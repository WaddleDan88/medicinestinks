import type { Comment, Post, User } from '@/data/types';

/** The signed-in user (used for Profile, Create Post authoring, etc.). */
export const CURRENT_USER_ID = 'u1';

const avatar = (n: number) => `https://i.pravatar.cc/240?img=${n}`;
const photo = (seed: string) => `https://picsum.photos/seed/canna-${seed}/1000/1000`;

/** ISO timestamp `h` hours ago. */
const t = (h: number) => new Date(Date.now() - h * 3600 * 1000).toISOString();

export const USERS: Record<string, User> = {
  u1: {
    id: 'u1',
    name: 'Dani Hartley',
    handle: 'danihart',
    avatar: avatar(47),
    bio: 'Medical patient & chronic-pain warrior 🌿 Sharing what actually helps. 21+ / education only.',
    location: 'Denver, CO',
    followers: 1840,
    following: 312,
    verified: false,
    badges: ['Medical patient', 'Advocate'],
  },
  u2: {
    id: 'u2',
    name: 'Marcus Vale',
    handle: 'marcusgrows',
    avatar: avatar(68),
    bio: 'Home cultivator. Soil, sun & patience. Grown, not sold. 🌱',
    location: 'Humboldt, CA',
    followers: 24300,
    following: 488,
    verified: true,
    badges: ['Grower', 'Advocate'],
  },
  u3: {
    id: 'u3',
    name: 'Dr. Lena Okafor',
    handle: 'dr.lenahealth',
    avatar: avatar(45),
    bio: 'Pharmacologist & science communicator. Cannabinoids, evidence & nuance. 🧪',
    location: 'Boston, MA',
    followers: 51200,
    following: 140,
    verified: true,
    badges: ['Researcher', 'Verified info'],
  },
  u4: {
    id: 'u4',
    name: 'Priya Anand',
    handle: 'priyaunwinds',
    avatar: avatar(44),
    bio: 'Low-dose lifestyle, big-dose sunsets. Climber, vinyl collector, calm enjoyer. 🌅',
    location: 'Portland, OR',
    followers: 9800,
    following: 670,
    verified: false,
    badges: ['Connoisseur'],
  },
  u5: {
    id: 'u5',
    name: 'Theo Brooks',
    handle: 'theo.terps',
    avatar: avatar(15),
    bio: 'I review by terpene profile, not just THC %. 200+ honest strain reviews. ⭐',
    location: 'Las Vegas, NV',
    followers: 33100,
    following: 210,
    verified: true,
    badges: ['Reviewer'],
  },
  u6: {
    id: 'u6',
    name: 'Sage Collective',
    handle: 'sagecollective',
    avatar: avatar(32),
    bio: 'Nonprofit advocating for legalization, expungement & patient access. ✊',
    location: 'Nationwide',
    followers: 78400,
    following: 95,
    verified: true,
    badges: ['Nonprofit', 'Advocacy'],
  },
};

export const USER_LIST: User[] = Object.values(USERS);

export function getUser(id: string): User {
  return USERS[id] ?? USERS.u1;
}

const c = (
  id: string,
  userId: string,
  text: string,
  h: number,
  likes: number,
  replies?: Comment[],
): Comment => ({ id, userId, text, createdAt: t(h), likes, replies });

export const POSTS: Post[] = [
  {
    id: 'p1',
    userId: 'u5',
    type: 'strain',
    image: photo('bluedream'),
    caption:
      'Blue Dream remains the gold standard for daytime balance. A gentle cerebral lift without the jitters — perfect for a creative afternoon. 🌿',
    createdAt: t(2),
    likes: 1284,
    tags: ['balanced', 'daytime', 'hybrid'],
    strain: {
      name: 'Blue Dream',
      kind: 'Hybrid',
      thc: '18–24%',
      cbd: '<1%',
      effects: ['Relaxed', 'Euphoric', 'Creative', 'Uplifted'],
      flavors: ['Berry', 'Herbal', 'Sweet'],
      rating: 4.5,
    },
    comments: [
      c('p1c1', 'u4', 'This is my desert-island strain 😍', 1, 23, [
        c('p1c1r1', 'u5', 'A classic for a reason!', 1, 5),
      ]),
      c('p1c2', 'u2', 'Grew a Blue Dream pheno last spring — endless yield too.', 1, 11),
    ],
  },
  {
    id: 'p2',
    userId: 'u1',
    type: 'medical',
    image: photo('relief'),
    caption:
      'Three months on a 1:1 CBD:THC tincture for chronic back pain, and for the first time in years I slept through the night. Not a cure — but real, measurable relief. Always talk to your care team. 💚 #patientjourney',
    createdAt: t(5),
    likes: 642,
    location: 'Denver, CO',
    tags: ['chronicpain', 'tincture', 'sleep'],
    comments: [
      c('p2c1', 'u3', 'So glad to hear it — 1:1 ratios are underrated for nociceptive pain.', 3, 31),
      c('p2c2', 'u6', 'Sending strength 🌿', 2, 8),
    ],
  },
  {
    id: 'p3',
    userId: 'u3',
    type: 'science',
    image: photo('neuro'),
    verified: true,
    caption:
      'Why does CBD ease anxiety for some but not others? A look at the serotonin 5-HT1A pathway — and why dose and individual endocannabinoid tone matter. The evidence is promising but early. Here is what the data actually says. 🧪',
    createdAt: t(7),
    likes: 2103,
    tags: ['CBD', 'anxiety', 'neuroscience'],
    sources: [
      {
        title: 'Cannabidiol in Anxiety and Sleep: A Large Case Series',
        publisher: 'The Permanente Journal',
        url: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6326553/',
      },
      {
        title: 'Cannabidiol as a Potential Treatment for Anxiety Disorders',
        publisher: 'Neurotherapeutics',
        url: 'https://pubmed.ncbi.nlm.nih.gov/26341731/',
      },
    ],
    comments: [
      c('p3c1', 'u1', 'Bookmarking this for my next appointment 🙏', 5, 19),
      c('p3c2', 'u2', 'Finally, sourced info on the feed.', 4, 27),
    ],
  },
  {
    id: 'p4',
    userId: 'u6',
    type: 'pride',
    image: photo('rally'),
    caption:
      '20+ states and counting. Every legalization win is decades of advocacy, expungement work, and patients who refused to be criminalized for medicine. We celebrate the plant — and the people who fought for it. 🌍✊ #LegalizeIt',
    createdAt: t(9),
    likes: 4821,
    tags: ['legalization', 'advocacy', 'community'],
    comments: [
      c('p4c1', 'u4', 'Proud of this community 💛', 6, 44),
      c('p4c2', 'u1', 'Representation and access matter.', 5, 12),
    ],
  },
  {
    id: 'p5',
    userId: 'u4',
    type: 'recreational',
    image: photo('sunset'),
    caption:
      'Sunset on the porch, a low-dose gummy, and my favourite record. Recreational does not have to mean excess — sometimes it is just a softer Sunday. 🌅',
    createdAt: t(12),
    likes: 977,
    tags: ['lowdose', 'selfcare', 'sunday'],
    comments: [c('p5c1', 'u1', 'The 5mg gummy renaissance is real 😌', 9, 16)],
  },
  {
    id: 'p6',
    userId: 'u2',
    type: 'benefits',
    image: photo('wellness'),
    caption:
      'Swapped my nightly glass of wine for a 5mg edible six months ago. Better sleep, no hangover, and my whole evening routine feels lighter. Anecdotal — but it works for me. 🌿',
    createdAt: t(20),
    likes: 1455,
    tags: ['sleep', 'wellness', 'calisober'],
    comments: [c('p6c1', 'u5', 'Cali-sober gang 🙌', 16, 22)],
  },
  {
    id: 'p7',
    userId: 'u2',
    type: 'strain',
    image: photo('gdp'),
    caption:
      'Grew this Granddaddy Purple batch myself — dense, frosty, and unmistakably grape. A true nightcap. Couch-lock warning for lightweights. 🍇',
    createdAt: t(26),
    likes: 1890,
    tags: ['indica', 'nighttime', 'homegrown'],
    strain: {
      name: 'Granddaddy Purple',
      kind: 'Indica',
      thc: '17–23%',
      cbd: '<1%',
      effects: ['Relaxed', 'Sleepy', 'Calm', 'Hungry'],
      flavors: ['Grape', 'Berry', 'Earthy'],
      rating: 4,
    },
    comments: [c('p7c1', 'u4', 'Those trichomes 🤩', 22, 18)],
  },
  {
    id: 'p8',
    userId: 'u6',
    type: 'medical',
    image: photo('patients'),
    caption:
      'PSA: "medical patient" is not a punchline. For people managing epilepsy, MS spasticity, chemo nausea, or PTSD, access can be life-changing. Compassion over stigma. 💚',
    createdAt: t(30),
    likes: 3320,
    tags: ['patients', 'stigma', 'access'],
    comments: [
      c('p8c1', 'u3', 'Well said. The pediatric epilepsy data alone is remarkable.', 26, 40),
    ],
  },
  {
    id: 'p9',
    userId: 'u3',
    type: 'science',
    image: photo('terpene'),
    verified: true,
    caption:
      'Terpenes 101: that "pine" note in your flower? Likely α-pinene — studied for alertness and bronchodilation. The "entourage effect" is still debated, but terpenes are far more than aroma. 🌲',
    createdAt: t(36),
    likes: 1760,
    tags: ['terpenes', 'entourage', 'pinene'],
    sources: [
      {
        title:
          'Taming THC: cannabis synergy and phytocannabinoid-terpenoid entourage effects',
        publisher: 'British Journal of Pharmacology',
        url: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3165946/',
      },
    ],
    comments: [
      c('p9c1', 'u5', 'This is why I review by terpene profile, not just THC %.', 30, 35),
    ],
  },
  {
    id: 'p10',
    userId: 'u5',
    type: 'recreational',
    image: photo('dispensary'),
    caption:
      'First legal dispensary visit in a brand-new state still feels surreal. The budtender walked me through everything, zero judgement. We have come a long way. 🏪',
    createdAt: t(44),
    likes: 712,
    tags: ['legalmarket', 'firsts'],
    comments: [],
  },
  {
    id: 'p11',
    userId: 'u4',
    type: 'benefits',
    image: photo('topical'),
    caption:
      'Topicals are the unsung heroes. A CBD balm on my climbing-wrecked forearms = actual recovery. No high, just relief exactly where I rub it. 🧗',
    createdAt: t(52),
    likes: 1044,
    tags: ['topicals', 'recovery', 'CBD'],
    comments: [c('p11c1', 'u1', 'Adding this to my post-leg-day kit 😅', 48, 9)],
  },
  {
    id: 'p12',
    userId: 'u2',
    type: 'pride',
    image: photo('culture'),
    caption:
      'From the people who kept the culture alive underground to the patients testifying at statehouses — this plant has always been about community. Grow loud. 🌱✊',
    createdAt: t(60),
    likes: 2588,
    tags: ['culture', 'community', 'grownnotsold'],
    comments: [c('p12c1', 'u6', '🌿💛', 55, 14)],
  },
  {
    id: 'p13',
    userId: 'u4',
    type: 'strain',
    image: photo('jackherer'),
    caption:
      'Named after the legend himself. Jack Herer is my go-to for a focused morning — clear, bright and motivating without the anxious edge. A genuine 5-star daytime sativa. ☀️',
    createdAt: t(72),
    likes: 2240,
    tags: ['sativa', 'daytime', 'focus'],
    strain: {
      name: 'Jack Herer',
      kind: 'Sativa',
      thc: '18–24%',
      cbd: '<1%',
      effects: ['Uplifted', 'Focused', 'Creative', 'Energetic'],
      flavors: ['Pine', 'Citrus', 'Pepper'],
      rating: 5,
    },
    comments: [
      c('p13c1', 'u5', 'Underrated take — the pepper note is 🔥', 68, 21, [
        c('p13c1r1', 'u4', 'Right? That β-caryophyllene kick.', 66, 6),
      ]),
    ],
  },
];

/** Curated sample images offered in the Create Post screen. */
export const SAMPLE_IMAGES: string[] = [
  photo('compose-1'),
  photo('compose-2'),
  photo('compose-3'),
  photo('compose-4'),
  photo('compose-5'),
  photo('compose-6'),
];

export const EFFECT_OPTIONS = [
  'Relaxed',
  'Euphoric',
  'Uplifted',
  'Creative',
  'Focused',
  'Energetic',
  'Sleepy',
  'Calm',
  'Happy',
  'Hungry',
  'Pain relief',
  'Giggly',
];

export const FLAVOR_OPTIONS = [
  'Citrus',
  'Pine',
  'Earthy',
  'Berry',
  'Grape',
  'Diesel',
  'Floral',
  'Sweet',
  'Herbal',
  'Pepper',
];
