const { ANIMAL_FACTS } = require('../data/animalFacts');

const CACHE_TTL_MS = 15 * 60 * 1000;
const REQUEST_TIMEOUT_MS = 8000;
const OG_IMAGE_TIMEOUT_MS = 2500;
const MAX_ARTICLES = 10;
const FACTS_PER_MIX = 4;
const DISCOVERIES_PER_MIX = 3;
const NEWS_PER_MIX = 3;

const ANIMAL_NEWS_FEEDS = [
  {
    source: 'Live Science',
    type: 'discovery',
    categoryLabel: 'Amazing Discovery',
    url: 'https://www.livescience.com/feeds/tag/animals',
  },
  {
    source: 'Phys.org',
    type: 'discovery',
    categoryLabel: 'Amazing Discovery',
    url: 'https://phys.org/rss-feed/biology-news/animals-news/',
  },
  {
    source: 'The Guardian',
    type: 'news',
    categoryLabel: 'Animal News',
    url: 'https://www.theguardian.com/lifeandstyle/pets/rss',
  },
  {
    source: 'The Guardian',
    type: 'news',
    categoryLabel: 'Animal News',
    url: 'https://www.theguardian.com/world/animals/rss',
  },
  {
    source: 'Good News Network',
    type: 'news',
    categoryLabel: 'Animal News',
    url: 'https://www.goodnewsnetwork.org/category/news/animals/feed/',
  },
];

const ANIMAL_KEYWORDS =
  /\b(animal|animals|wildlife|pet|pets|dog|dogs|puppy|puppies|canine|cat|cats|kitten|kittens|feline|rabbit|rabbits|bunny|fox|foxes|panda|pandas|penguin|penguins|octopus|octopuses|otter|otters|bird|birds|owl|owls|bee|bees|whale|whales|dolphin|dolphins|seal|seals|elephant|elephants|tiger|tigers|lion|lions|bear|bears|wolf|wolves|turtle|turtles|frog|frogs|amphibian|mammal|mammals|crocodile|baboon|monkey|orangutan|koala|kangaroo|deer|horse|horses|rescue|rescued|adoption|adopted|shelter|sanctuary|reintroduction|species)\b/i;

const EXCLUDED_TOPICS =
  /\b(attack|attacks|mauled|muzzled|kill|kills|killed|slaughter|slaughterhouse|poach|poaching|flesh-eating|skeleton|parasite|cancer|tumor|tumors|bird flu|virus|cull|culling|euthanize|abuse|cruelty|starving|dead|death|tax return|kfc|ukraine|russia|trump|election|tariff|artificial intelligence|gifts i'?d give|shopping|obituary|climate change|emissions|fossil fuel|deforestation|fungus|fungi|mushroom|drought|wildfire)\b/i;

const ENGAGING_KEYWORDS =
  /\b(discover|discovered|discovery|new species|rare|first-of-its-kind|never-before-seen|surprising|surprisingly|secret|clever|smart|intelligent|behavior|camouflage|pupils|puppy-dog eyes|rescue|rescued|saved|adopt|adopted|adoption|shelter|reunited|return|returns|miracle|sanctuary|reintroduction|train-loving|hero|bond|baby|cub|pup|kitten|puppy|chick|otter|panda|penguin|fox|rabbit|cat|dog|whale|octopus)\b/gi;

let newsCache = {
  articles: [],
  fetchedAt: null,
  expiresAt: 0,
};

function decodeHtmlEntities(text) {
  if (!text) return '';

  const namedEntities = {
    '&amp;': '&',
    '&lt;': '<',
    '&gt;': '>',
    '&quot;': '"',
    '&#39;': "'",
    '&apos;': "'",
    '&nbsp;': ' ',
    '&rsquo;': '\u2019',
    '&lsquo;': '\u2018',
    '&rdquo;': '\u201D',
    '&ldquo;': '\u201C',
    '&ndash;': '\u2013',
    '&mdash;': '\u2014',
    '&hellip;': '\u2026',
  };

  return text
    .replace(
      /&(amp|lt|gt|quot|apos|nbsp|rsquo|lsquo|rdquo|ldquo|ndash|mdash|hellip|#39);/gi,
      (match) => namedEntities[match.toLowerCase()] || match
    )
    .replace(/&#(\d+);/g, (_, code) => {
      const num = Number(code);
      return Number.isFinite(num) ? String.fromCodePoint(num) : '';
    })
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => {
      const num = parseInt(hex, 16);
      return Number.isFinite(num) ? String.fromCodePoint(num) : '';
    });
}

function stripCdata(value) {
  if (!value) return '';
  return value.replace(/^<!\[CDATA\[([\s\S]*?)\]\]>$/i, '$1').trim();
}

function extractTag(block, tagName) {
  const escaped = tagName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`<${escaped}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${escaped}>`, 'i');
  const match = block.match(regex);
  return match ? stripCdata(match[1]) : '';
}

function extractDescription(rawDescription) {
  if (!rawDescription) return '';

  const decodedHtml = decodeHtmlEntities(stripCdata(rawDescription));
  const firstParagraphMatch = decodedHtml.match(/<p[^>]*>([\s\S]*?)<\/p>/i);
  const candidate = firstParagraphMatch ? firstParagraphMatch[1] : decodedHtml;

  const plainText = decodeHtmlEntities(
    candidate
      .replace(/<[^>]+>/g, ' ')
      .replace(/Continue reading\.\.\./gi, '')
      .replace(/\s+/g, ' ')
      .trim()
  );

  if (plainText.length <= 220) {
    return plainText;
  }

  return `${plainText.slice(0, 217).replace(/\s+\S*$/, '')}...`;
}

function extractImageUrl(itemBlock, rawDescription) {
  const mediaMatches = [...itemBlock.matchAll(/<media:content\b([^>]*?)\/?>/gi)];
  if (mediaMatches.length > 0) {
    let bestUrl = '';
    let bestWidth = -1;

    for (const match of mediaMatches) {
      const attrs = match[1];
      const urlMatch = attrs.match(/\burl=["']([^"']+)["']/i);
      if (!urlMatch) continue;

      const widthMatch = attrs.match(/\bwidth=["'](\d+)["']/i);
      const width = widthMatch ? Number(widthMatch[1]) : 0;
      if (width >= bestWidth) {
        bestWidth = width;
        bestUrl = decodeHtmlEntities(urlMatch[1]);
      }
    }

    if (bestUrl) return bestUrl;
  }

  const thumbMatch = itemBlock.match(/<media:thumbnail\b[^>]*\burl=["']([^"']+)["']/i);
  if (thumbMatch) {
    return decodeHtmlEntities(thumbMatch[1]);
  }

  const enclosureMatch = itemBlock.match(/<enclosure\b([^>]*?)\/?>/i);
  if (enclosureMatch) {
    const attrs = enclosureMatch[1];
    const urlMatch = attrs.match(/\burl=["']([^"']+)["']/i);
    const typeMatch = attrs.match(/\btype=["']([^"']+)["']/i);
    if (urlMatch && (!typeMatch || typeMatch[1].startsWith('image/'))) {
      return decodeHtmlEntities(urlMatch[1]);
    }
  }

  if (rawDescription) {
    const decoded = decodeHtmlEntities(rawDescription);
    const imgMatch = decoded.match(/<img\b[^>]*\bsrc=["']([^"']+)["']/i);
    if (imgMatch) {
      return decodeHtmlEntities(imgMatch[1]);
    }
  }

  return null;
}

function scoreArticle(title, description, hasImage) {
  const text = `${title} ${description}`;
  const matches = text.match(ENGAGING_KEYWORDS) || [];
  let score = matches.length * 2;
  if (hasImage) score += 4;
  return score;
}

function getDailyCuratedFacts(count) {
  if (!ANIMAL_FACTS.length) return [];
  const now = new Date();
  const startOfYear = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((now - startOfYear) / 86400000);
  const startIndex = dayOfYear % ANIMAL_FACTS.length;

  const selected = [];
  for (let i = 0; i < Math.min(count, ANIMAL_FACTS.length); i++) {
    selected.push(ANIMAL_FACTS[(startIndex + i) % ANIMAL_FACTS.length]);
  }
  return selected;
}

async function fetchOgImage(articleUrl) {
  try {
    const response = await fetch(articleUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; PawFinder/1.0)',
        Accept: 'text/html',
      },
      signal: AbortSignal.timeout(OG_IMAGE_TIMEOUT_MS),
    });
    if (!response.ok) return null;
    const html = await response.text();
    const match =
      html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i) ||
      html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i);
    if (match && /^https?:\/\//i.test(match[1])) {
      return decodeHtmlEntities(match[1]);
    }
  } catch {
    return null;
  }
  return null;
}

async function enrichMissingImages(items) {
  const tasks = items.map(async (item) => {
    if (item.image || !item.link) return item;
    const ogImage = await fetchOgImage(item.link);
    return ogImage ? { ...item, image: ogImage } : item;
  });
  return Promise.all(tasks);
}

function interleaveMix(facts, discoveries, news) {
  const mixed = [];
  const maxRounds = Math.max(facts.length, discoveries.length, news.length);
  for (let i = 0; i < maxRounds; i++) {
    if (i < facts.length) mixed.push(facts[i]);
    if (i < discoveries.length) mixed.push(discoveries[i]);
    if (i < news.length) mixed.push(news[i]);
  }
  return mixed.slice(0, MAX_ARTICLES);
}

function parseRssFeed(xmlText, feedConfig) {
  const items = [];
  const itemMatches = xmlText.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi);

  for (const match of itemMatches) {
    const block = match[1];
    const title = decodeHtmlEntities(extractTag(block, 'title')).replace(/\s+/g, ' ').trim();
    const link = decodeHtmlEntities(extractTag(block, 'link')).trim();
    const rawDate = extractTag(block, 'pubDate') || extractTag(block, 'dc:date');
    const rawDescription = extractTag(block, 'description');

    if (!title || !link || !/^https?:\/\//i.test(link)) {
      continue;
    }

    const parsedDate = rawDate ? new Date(rawDate) : null;
    if (!parsedDate || Number.isNaN(parsedDate.getTime())) {
      continue;
    }

    const description = extractDescription(rawDescription);
    const combinedText = `${title} ${description}`;

    if (!ANIMAL_KEYWORDS.test(combinedText) || EXCLUDED_TOPICS.test(combinedText)) {
      continue;
    }

    const image = extractImageUrl(block, rawDescription);

    items.push({
      id: link,
      type: feedConfig.type,
      categoryLabel: feedConfig.categoryLabel,
      title,
      description,
      link,
      image,
      source: feedConfig.source,
      publishedAt: parsedDate.toISOString(),
      _score: scoreArticle(title, description, Boolean(image)),
    });
  }

  return items;
}

async function fetchSingleFeed(feedConfig) {
  const response = await fetch(feedConfig.url, {
    headers: {
      'User-Agent': 'PawFinder/1.0 (+https://pawfinder.local)',
      Accept: 'application/rss+xml, application/xml, text/xml',
    },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  if (!response.ok) {
    throw new Error(`Feed ${feedConfig.url} returned status ${response.status}`);
  }

  const xmlText = await response.text();
  return parseRssFeed(xmlText, feedConfig);
}

async function getDailyAnimalNews(req, res) {
  try {
    const now = Date.now();
    if (newsCache.articles.length > 0 && now < newsCache.expiresAt) {
      return res.json({
        articles: newsCache.articles,
        fetchedAt: newsCache.fetchedAt,
      });
    }

    const results = await Promise.allSettled(
      ANIMAL_NEWS_FEEDS.map((feed) => fetchSingleFeed(feed))
    );

    const successfulFeeds = results.filter((r) => r.status === 'fulfilled');
    const seenLinks = new Set();
    const seenTitles = new Set();
    const discoveries = [];
    const news = [];

    for (const result of successfulFeeds) {
      for (const article of result.value) {
        const normalizedTitle = article.title.toLowerCase();
        if (seenLinks.has(article.link) || seenTitles.has(normalizedTitle)) {
          continue;
        }
        seenLinks.add(article.link);
        seenTitles.add(normalizedTitle);

        if (article.type === 'discovery') {
          discoveries.push(article);
        } else {
          news.push(article);
        }
      }
    }

    const byScoreThenDate = (a, b) => {
      if (b._score !== a._score) return b._score - a._score;
      return new Date(b.publishedAt) - new Date(a.publishedAt);
    };

    discoveries.sort(byScoreThenDate);
    news.sort(byScoreThenDate);

    const selectedDiscoveries = discoveries.slice(0, DISCOVERIES_PER_MIX);
    const selectedNews = await enrichMissingImages(news.slice(0, NEWS_PER_MIX));
    const selectedFacts = getDailyCuratedFacts(FACTS_PER_MIX);

    const stripScore = ({ _score, ...rest }) => rest;
    const articles = interleaveMix(
      selectedFacts,
      selectedDiscoveries.map(stripScore),
      selectedNews.map(stripScore)
    );
    const fetchedAt = new Date().toISOString();

    if (articles.length > 0) {
      newsCache = {
        articles,
        fetchedAt,
        expiresAt: Date.now() + CACHE_TTL_MS,
      };
    }

    return res.json({
      articles,
      fetchedAt,
    });
  } catch (error) {
    console.error('Error fetching daily animal news:', error.message);
    return res.status(500).json({
      error: 'Failed to load daily animal news.',
      articles: [],
    });
  }
}

module.exports = {
  getDailyAnimalNews,
};
