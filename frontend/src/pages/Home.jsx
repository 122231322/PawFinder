import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PawIcon from '../components/PawIcon';
import FavoriteHeartButton from '../components/FavoriteHeartButton';
import { fetchDailyAnimalNews } from '../utils/newsApi';
import { useLanguage } from '../context/LanguageContext';
import './Home.css';

const SAMPLE_ANIMALS = [
  {
    id: '1',
    name: 'Luna',
    species: 'Dog',
    age: '2 years',
    location: 'Tbilisi',
    image:
      'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: '2',
    name: 'Milo',
    species: 'Cat',
    age: '1 year',
    location: 'Batumi',
    image:
      'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: '3',
    name: 'Bella',
    species: 'Dog',
    age: '3 years',
    location: 'Kutaisi',
    image:
      'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: '4',
    name: 'Simba',
    species: 'Cat',
    age: '8 months',
    location: 'Tbilisi',
    image:
      'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=600&q=80',
  },
];

function formatPublishedDate(isoString) {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function Home() {
  const { t, localizeSpecies, localizeAge, localizeLocation } = useLanguage();
  const [articles, setArticles] = useState([]);
  const [currentNewsIndex, setCurrentNewsIndex] = useState(0);
  const [newsStatus, setNewsStatus] = useState('loading');
  const [newsError, setNewsError] = useState('');
  const [failedImageUrl, setFailedImageUrl] = useState(null);

  const fetchAndSetNews = useCallback(async (signal) => {
    try {
      const fetched = await fetchDailyAnimalNews({ signal });
      setArticles(fetched);
      setCurrentNewsIndex(0);
      setFailedImageUrl(null);
      setNewsStatus(fetched.length > 0 ? 'ready' : 'empty');
    } catch (error) {
      if (error.name === 'AbortError') return;
      setArticles([]);
      setNewsError(error.message || 'Unable to load daily animal news.');
      setNewsStatus('error');
    }
  }, []);

  const loadNews = useCallback(() => {
    setNewsStatus('loading');
    setNewsError('');
    fetchAndSetNews();
  }, [fetchAndSetNews]);

  useEffect(() => {
    const controller = new AbortController();
    fetchAndSetNews(controller.signal);
    return () => controller.abort();
  }, [fetchAndSetNews]);

  const activeArticle = articles[currentNewsIndex] || null;
  const showArticleImage =
    Boolean(activeArticle?.image) && failedImageUrl !== activeArticle?.image;

  const handlePrevNews = () => {
    setCurrentNewsIndex((prev) =>
      prev === 0 ? articles.length - 1 : prev - 1
    );
  };

  const handleNextNews = () => {
    setCurrentNewsIndex((prev) =>
      prev === articles.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className="home-page">
      {/* 1. Framed Hero Banner (Reference Layout) */}
      <section className="hero-band">
        <div className="container">
          <div className="hero-card">
            <div className="hero-content">
              <span className="hero-badge">
                <img
                  src="/assets/pawfinder-paw.png"
                  alt=""
                  aria-hidden="true"
                  className="hero-badge-paw"
                />
                <span>PawFinder</span>
              </span>
              <h1 className="hero-slogan">{t('home.slogan')}</h1>
              <p className="hero-description">{t('home.description')}</p>
              <div className="hero-actions">
                <Link to="/pets" className="btn btn-primary hero-action-btn">
                  <PawIcon
                    size={18}
                    color="var(--color-bright-pink)"
                    className="hero-btn-paw"
                  />
                  <span>{t('home.browsePets')}</span>
                </Link>
                <Link
                  to="/lost-found"
                  className="btn btn-secondary hero-action-btn"
                >
                  <PawIcon
                    size={18}
                    color="var(--color-bright-pink)"
                    className="hero-btn-paw"
                  />
                  <span>{t('home.lostFoundBtn')}</span>
                </Link>
              </div>
            </div>

            <div className="hero-media">
              <div className="hero-image-frame">
                <img
                  src="/assets/hero-kitten-white.jpg"
                  alt="Fluffy white kitten lying on a soft pink background"
                  className="hero-image hero-image-light"
                />
                <img
                  src="/assets/hero-kitten-black.jpg"
                  alt="Cute black and white tuxedo kitten on a soft pink background"
                  className="hero-image hero-image-dark"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Main Asymmetric Split Band (Reference Layout) */}
      <section className="overview-band">
        <div className="container overview-grid">
          {/* Left — Daily Animal News */}
          <div className="overview-col">
            <h2 className="home-band-title">{t('home.newsTitle')}</h2>
            <article className="news-feature-card">
              <PawIcon size={32} color="currentColor" className="news-deco-paw news-deco-1" />
              <PawIcon size={22} color="currentColor" className="news-deco-paw news-deco-2" />
              <PawIcon size={26} color="currentColor" className="news-deco-paw news-deco-3" />
              <PawIcon size={20} color="currentColor" className="news-deco-paw news-deco-4" />
              <PawIcon size={28} color="currentColor" className="news-deco-paw news-deco-5" />
              <PawIcon size={18} color="currentColor" className="news-deco-paw news-deco-6" />
              <div
                className={`news-visual${
                  newsStatus === 'ready' && showArticleImage
                    ? ' news-visual-has-image'
                    : ''
                }`}
              >
                {newsStatus === 'ready' && showArticleImage ? (
                  <img
                    src={activeArticle.image}
                    alt={activeArticle.title}
                    className="news-visual-img"
                    onError={() => setFailedImageUrl(activeArticle.image)}
                  />
                ) : (
                  <div className="news-visual-circle" aria-hidden="true">
                    <img
                      src="/assets/pawfinder-paw.png"
                      alt=""
                      className="news-visual-paw"
                    />
                  </div>
                )}
                <span className="news-badge">
                  {newsStatus === 'ready' && activeArticle
                    ? activeArticle.categoryLabel === 'Animal Fact of the Day'
                      ? t('home.newsFactPrefix')
                      : activeArticle.categoryLabel || activeArticle.source
                    : newsStatus === 'loading'
                    ? t('home.newsUpdating')
                    : t('home.newsBadge')}
                </span>
              </div>

              <div className="news-body">
                {newsStatus === 'loading' && (
                  <>
                    <span className="news-meta">{t('home.newsTitle')}</span>
                    <h3>{t('home.newsLoading')}</h3>
                    <p>{t('home.newsLoadingDesc')}</p>
                  </>
                )}

                {newsStatus === 'error' && (
                  <>
                    <span className="news-meta">{t('home.newsTitle')}</span>
                    <h3>{t('home.newsUnavailable')}</h3>
                    <p>{newsError}</p>
                    <div className="news-actions">
                      <button
                        type="button"
                        className="btn btn-secondary news-btn"
                        onClick={() => loadNews()}
                      >
                        {t('home.newsTryAgain')}
                      </button>
                    </div>
                  </>
                )}

                {newsStatus === 'empty' && (
                  <>
                    <span className="news-meta">{t('home.newsTitle')}</span>
                    <h3>{t('home.newsEmpty')}</h3>
                    <p>{t('home.newsEmptyDesc')}</p>
                    <div className="news-actions">
                      <button
                        type="button"
                        className="btn btn-secondary news-btn"
                        onClick={() => loadNews()}
                      >
                        {t('home.newsRefresh')}
                      </button>
                    </div>
                  </>
                )}

                {newsStatus === 'ready' && activeArticle && (
                  <>
                    <span className="news-meta">
                      {activeArticle.type === 'fact'
                        ? `${t('home.newsFactPrefix')}${
                            activeArticle.source
                              ? ` • ${activeArticle.source}`
                              : ''
                          }`
                        : `${formatPublishedDate(activeArticle.publishedAt)}${
                            activeArticle.source
                              ? ` • ${activeArticle.source}`
                              : ''
                          }`}
                    </span>
                    <h3 title={activeArticle.title}>{activeArticle.title}</h3>
                    {activeArticle.description && (
                      <p>{activeArticle.description}</p>
                    )}
                    <div className="news-actions">
                      <a
                        href={activeArticle.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary news-btn"
                      >
                        {activeArticle.type === 'fact'
                          ? t('home.newsVerifySource')
                          : t('home.newsReadStory')}
                      </a>

                      {articles.length > 1 && (
                        <div
                          className="news-pager"
                          aria-label="Article navigation"
                        >
                          <button
                            type="button"
                            className="news-pager-btn"
                            onClick={handlePrevNews}
                            aria-label={t('home.newsPrev')}
                          >
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <polyline points="15 18 9 12 15 6" />
                            </svg>
                          </button>
                          <span className="news-pager-count">
                            {currentNewsIndex + 1} / {articles.length}
                          </span>
                          <button
                            type="button"
                            className="news-pager-btn"
                            onClick={handleNextNews}
                            aria-label={t('home.newsNext')}
                          >
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <polyline points="9 18 15 12 9 6" />
                            </svg>
                          </button>
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>
            </article>
          </div>

          {/* Right — Stacked Easy Steps + How PawFinder Helps */}
          <div className="overview-col overview-right-stack">
            <div>
              <h2 className="home-band-title">{t('home.howItWorks')}</h2>
              <div className="compact-steps-grid">
                <div className="compact-step-card">
                  <span className="step-number">1</span>
                  <h3>{t('home.step1Title')}</h3>
                  <p>{t('home.step1Desc')}</p>
                </div>

                <div className="compact-step-card">
                  <span className="step-number">2</span>
                  <h3>{t('home.step2Title')}</h3>
                  <p>{t('home.step2Desc')}</p>
                </div>

                <div className="compact-step-card">
                  <span className="step-number">3</span>
                  <h3>{t('home.step3Title')}</h3>
                  <p>{t('home.step3Desc')}</p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="home-band-title">{t('home.howHelps')}</h2>
              <div className="compact-helps-grid">
                <article className="compact-help-card compact-help-pink">
                  <div className="compact-help-img-wrap">
                    <img
                      src="https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&w=500&q=80"
                      alt="Dog and cat resting together in a loving home"
                      className="compact-help-img"
                    />
                  </div>
                  <div className="compact-help-body">
                    <h3>{t('home.helpAdoptTitle')}</h3>
                    <p>{t('home.helpAdoptDesc')}</p>
                    <Link to="/pets" className="helps-link">
                      {t('home.helpAdoptLink')}
                    </Link>
                  </div>
                </article>

                <article className="compact-help-card compact-help-blue">
                  <div className="compact-help-img-wrap">
                    <img
                      src="https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&w=500&q=80"
                      alt="Friendly dog looking ahead"
                      className="compact-help-img"
                    />
                  </div>
                  <div className="compact-help-body">
                    <h3>{t('home.helpLfTitle')}</h3>
                    <p>{t('home.helpLfDesc')}</p>
                    <Link to="/lost-found" className="helps-link">
                      {t('home.helpLfLink')}
                    </Link>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Featured Animals (Preserved Existing Content) */}
      <section className="featured-section">
        <div className="container">
          <div className="section-heading">
            <div className="section-title-row">
              <PawIcon size={24} withCircle circleBg="var(--color-pastel-pink)" />
              <h2>{t('home.featuredTitle')}</h2>
            </div>
            <p>{t('home.featuredSubtitle')}</p>
          </div>

          <div className="featured-grid">
            {SAMPLE_ANIMALS.map((animal) => (
              <article key={animal.id} className="animal-card">
                <div className="animal-image-wrap">
                  <img
                    src={animal.image}
                    alt={`${animal.name}, ${animal.species}`}
                    className="animal-image"
                  />
                  <span className="animal-species-badge">
                    {localizeSpecies(animal.species)}
                  </span>
                  <FavoriteHeartButton pet={animal} />
                </div>
                <div className="animal-card-body">
                  <h3>{animal.name}</h3>
                  <ul className="animal-meta">
                    <li>
                      <strong>{t('common.age')}:</strong> {localizeAge(animal.age)}
                    </li>
                    <li>
                      <strong>{t('common.location')}:</strong>{' '}
                      {localizeLocation(animal.location)}
                    </li>
                  </ul>
                  <Link to="/pets" className="btn btn-secondary animal-btn">
                    {t('home.viewDetails')}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Final Call to Action (Preserved) */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-banner">
            <PawIcon
              size={30}
              color="var(--color-bright-pink)"
              className="cta-deco-paw cta-deco-1"
            />
            <PawIcon
              size={24}
              color="var(--color-bright-pink)"
              className="cta-deco-paw cta-deco-2"
            />

            <PawIcon
              size={32}
              withCircle
              circleBg="var(--color-surface)"
              className="cta-main-paw"
            />
            <h2>{t('home.ctaTitle')}</h2>
            <p>{t('home.ctaDesc')}</p>
            <Link to="/pets" className="btn btn-primary">
              {t('home.browsePets')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
