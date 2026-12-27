/**
 * Curated, fact-checked Animal Facts of the Day.
 * Every fact is evergreen (publishedAt: null) and links to a verified,
 * authoritative source so its accuracy can be checked.
 */
const ANIMAL_FACTS = [
  {
    id: 'fact-sea-otter-kelp',
    type: 'fact',
    categoryLabel: 'Animal Fact of the Day',
    title: 'Sea otters wrap themselves in kelp like a blanket to sleep',
    description:
      'To keep from drifting out to sea while napping on their backs, sea otters anchor themselves in giant kelp—and mothers and pups often hold paws.',
    source: 'National Geographic',
    link: 'https://www.nationalgeographic.com/animals/mammals/facts/sea-otter',
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Sea_Otter_%28Enhydra_lutris%29_%2825169790524%29_crop.jpg/330px-Sea_Otter_%28Enhydra_lutris%29_%2825169790524%29_crop.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    publishedAt: null,
  },
  {
    id: 'fact-octopus-hearts',
    type: 'fact',
    categoryLabel: 'Animal Fact of the Day',
    title: 'Octopuses have three hearts, nine brains, and blue blood',
    description:
      'Two hearts pump blood to the gills, one circulates it to the body, and each of their eight arms has its own nerve cluster that acts like a mini-brain.',
    source: 'National Geographic',
    link: 'https://www.nationalgeographic.com/animals/invertebrates/facts/octopus-facts',
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Octopus2.jpg/330px-Octopus2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    publishedAt: null,
  },
  {
    id: 'fact-red-panda-thumb',
    type: 'fact',
    categoryLabel: 'Animal Fact of the Day',
    title: 'Red pandas have a built-in "false thumb" for gripping bamboo',
    description:
      'An enlarged wrist bone works like an opposable thumb, helping red pandas climb trees and hold onto bamboo stalks—even though they are closer to raccoons than bears.',
    source: "Smithsonian's National Zoo",
    link: 'https://nationalzoo.si.edu/animals/red-panda',
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Red_Panda_%2824986761703%29.jpg/330px-Red_Panda_%2824986761703%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    publishedAt: null,
  },
  {
    id: 'fact-dog-nose-print',
    type: 'fact',
    categoryLabel: 'Animal Fact of the Day',
    title: "Every dog's nose print is as unique as a human fingerprint",
    description:
      'The pattern of ridges and creases on a dog’s nose forms early in puppyhood and never changes—it was even used for official canine registration starting in 1938.',
    source: 'American Kennel Club',
    link: 'https://www.akc.org/expert-advice/lifestyle/dog-facts/',
    image:
      'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=600&q=80',
    publishedAt: null,
  },
  {
    id: 'fact-cat-purr-frequency',
    type: 'fact',
    categoryLabel: 'Animal Fact of the Day',
    title: 'Cats purr at frequencies linked to bone and tissue healing',
    description:
      'Domestic cats purr between 25 and 150 Hz—the same vibrational range used in medicine to help stimulate bone density and soothe muscle and tendon recovery.',
    source: 'BBC Science Focus',
    link: 'https://www.sciencefocus.com/nature/why-do-cats-purr',
    image:
      'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=600&q=80',
    publishedAt: null,
  },
  {
    id: 'fact-rabbit-binky',
    type: 'fact',
    categoryLabel: 'Animal Fact of the Day',
    title: 'Happy rabbits leap and twist mid-air in a dance called a "binky"',
    description:
      'When a rabbit feels safe and overjoyed, it jumps straight up, twists its body, and kicks its feet out—plus, its side-set eyes give it nearly 360-degree vision.',
    source: 'House Rabbit Society',
    link: 'https://rabbit.org/behavior/',
    image:
      'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=600&q=80',
    publishedAt: null,
  },
  {
    id: 'fact-arctic-fox-coat',
    type: 'fact',
    categoryLabel: 'Animal Fact of the Day',
    title: 'Arctic foxes change coat colors with the seasons using daylight',
    description:
      'Triggered by changing daylight hours, an Arctic fox swaps its earthy brown summer fur for a snow-white winter coat whose hollow hairs also trap extra warmth.',
    source: 'National Geographic',
    link: 'https://www.nationalgeographic.com/animals/mammals/facts/arctic-fox',
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Vulpes_lagopus_in_Iceland_%28cropped_3%29.jpg/330px-Vulpes_lagopus_in_Iceland_%28cropped_3%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    publishedAt: null,
  },
  {
    id: 'fact-penguin-pebbles',
    type: 'fact',
    categoryLabel: 'Animal Fact of the Day',
    title: 'Gentoo and Adélie penguins build pebble nests—and steal stones',
    description:
      'Because melting Antarctic snow can chill eggs, penguins stack pebbles into raised nests to keep them dry—and cheeky neighbors often swipe stones when backs are turned.',
    source: 'BBC Earth',
    link: 'https://www.bbcearth.com/news/why-do-penguins-steal-pebbles',
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Gentoo_Penguin.png/330px-Gentoo_Penguin.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    publishedAt: null,
  },
];

module.exports = {
  ANIMAL_FACTS,
};
