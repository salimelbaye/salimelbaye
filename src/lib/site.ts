import type { LucideIcon } from 'lucide-react';
import { Activity, Bot, Medal, Rocket, ShieldCheck, Smartphone, TrendingUp } from 'lucide-react';

/**
 * Single source of truth for every piece of content on the site.
 * Edit here, not in components — sections read from these arrays.
 *
 * Rule for this file: nothing invented. No statistics, ratings, download
 * counts, employers, dates or certificate names that Salim has not supplied.
 */

export const site = {
  name: 'Salim Elbaye',
  role: 'Mobile App Developer • Founder of DawnSpar • Cybersecurity',
  tagline: "Mobile apps built with an athlete's discipline and a military standard.",
  url: 'https://salimelbaye.com',
  email: 'contact@salimelbaye.com',
  locale: 'en_US',
  description:
    'Independent mobile app developer and founder of DawnSpar. I design, build and publish my own apps with AI-assisted development and a cybersecurity certification behind how I treat what users trust me with. Two boxing training apps are live on Google Play.',
  ogImage: '/og.png',
  portrait: '/salim-elbaye.jpg',
  social: {
    github: 'https://github.com/salimelbaye',
    linkedin: 'https://www.linkedin.com/in/salim-el-baye-b124a9112/',
    email: 'mailto:contact@salimelbaye.com',
  },
} as const;

/**
 * Ownership codes for search engine webmaster tools. Each console shows a
 * meta tag when the site is added with the "HTML tag" method; paste only the
 * value of its `content` attribute here. An empty string renders no tag.
 * These codes are public by design: they appear in the page source.
 */
export const verification = {
  /** Google Search Console → <meta name="google-site-verification" …> */
  google: 'esHvWrDY4xLsZubYNIi6sI5aPmzU5ZM9Op8M3BJSReU',
  /** Bing Webmaster Tools → <meta name="msvalidate.01" …> */
  bing: 'B462BB4759C65A1D67FCDE13CDDCE5BB',
  /** Yandex Webmaster → <meta name="yandex-verification" …> */
  yandex: '3deafb345a6c2241',
} as const;

export const nav = [
  { label: 'Apps', href: '/#apps' },
  { label: 'DawnSpar', href: '/#dawnspar' },
  { label: 'Focus', href: '/#focus' },
  { label: 'Journey', href: '/#about' },
  { label: 'Code', href: '/#code' },
  { label: 'Credentials', href: '/#credentials' },
  { label: 'Contact', href: '/#contact' },
] as const;

/* ────────────────────────────────────────────────────────────
   Identity — the five things that describe Salim, in his words
   ──────────────────────────────────────────────────────────── */

export type Pillar = { title: string; line: string; icon: LucideIcon };

export const pillars: Pillar[] = [
  { title: 'Athlete', line: 'Sport and physical training came first.', icon: Activity },
  { title: 'Military experience', line: 'A standard to meet, and a job to finish.', icon: Medal },
  { title: 'Cybersecurity certified', line: 'Security is part of the build, not a patch.', icon: ShieldCheck },
  { title: 'AI-assisted developer', line: 'Vibe coding, with my name on every release.', icon: Bot },
  { title: 'Founder of DawnSpar', line: 'My own products, from idea to store listing.', icon: Rocket },
];

/* ────────────────────────────────────────────────────────────
   Published apps
   ──────────────────────────────────────────────────────────── */

export type App = {
  slug: string;
  /** Exact Google Play store name. */
  name: string;
  shortName: string;
  packageId: string;
  platform: string;
  category: string;
  tagline: string;
  summary: string;
  features: string[];
  /** Short facts taken from the store listing. */
  facts: string[];
  icon: string;
  screen: string;
  screenAlt: string;
  storeUrl: string;
  /** The app's page on dawnspar.com. */
  studioUrl: string;
  privacyUrl: string;
};

/**
 * The two published apps. Every line here matches the public Google Play
 * listing or the app's own page on dawnspar.com — keep it that way. Each
 * privacyUrl is the public policy URL registered in Google Play Console, so
 * change one only together with the store listing.
 */
export const apps: App[] = [
  {
    slug: 'boxer-ai',
    name: 'Boxing Workout: Boxer AI',
    shortName: 'Boxer AI',
    packageId: 'com.boxerai.boxingworkout',
    platform: 'Android',
    category: 'Sports',
    tagline: 'Shadowboxing with a phone camera that counts your punches.',
    summary:
      'Boxing workouts, training challenges and camera-based shadowboxing at home. In supported sessions the phone camera recognises your punches as you throw them — and the camera pictures are analysed on the phone and never leave it.',
    features: [
      'Camera-based punch recognition in supported sessions',
      'Workouts, challenges and drills at your own pace',
      'Session history and performance records',
    ],
    facts: ['Android', 'Free', 'Contains ads', 'No account'],
    icon: '/apps/boxer-ai-icon.png',
    screen: '/apps/boxer-ai-screen.webp',
    screenAlt: 'Boxer AI session screen: the camera tracks a boxer and shows punch count, combo and time',
    storeUrl: 'https://play.google.com/store/apps/details?id=com.boxerai.boxingworkout',
    studioUrl: 'https://dawnspar.com/apps/boxer-ai/',
    privacyUrl: '/boxer-ai-privacy/',
  },
  {
    slug: 'boxing-coach',
    name: 'Boxing Coach: Home Training',
    shortName: 'Boxing Coach',
    packageId: 'com.boxing.coach.hometraining',
    platform: 'Android',
    category: 'Sports',
    tagline: 'A structured boxing coach for training at home.',
    summary:
      'Round-by-round boxing workouts by level and goal — fundamentals, conditioning, speed and endurance — with combinations, reaction training and progress tracking. No equipment needed.',
    features: [
      'Structured workouts, round by round',
      'Combos, defense, footwork and HIIT quick sessions',
      'Reaction training, challenges and progress tracking',
    ],
    facts: ['Android', 'Free', 'Contains ads', 'No account'],
    icon: '/apps/boxing-coach-icon.png',
    screen: '/apps/boxing-coach-screen.webp',
    screenAlt: 'Boxing Coach start screen: a boxer holding focus mitts above a Start Training button',
    storeUrl: 'https://play.google.com/store/apps/details?id=com.boxing.coach.hometraining',
    studioUrl: 'https://dawnspar.com/apps/boxing-coach/',
    privacyUrl: '/boxing-coach-privacy/',
  },
];

/**
 * Every public privacy policy on this domain. These URLs are registered in
 * Google Play Console, so they must keep resolving. Both pages are served by
 * their own path-scoped Workers, not by this app.
 */
export const privacyPolicies = [
  { name: 'Boxer AI', url: '/boxer-ai-privacy/' },
  { name: 'Boxing Coach: Home Training', url: '/boxing-coach-privacy/' },
] as const;

/* ────────────────────────────────────────────────────────────
   DawnSpar — the studio
   ──────────────────────────────────────────────────────────── */

export const studio = {
  name: 'DawnSpar',
  url: 'https://dawnspar.com',
  mark: '/dawnspar-mark.png',
  summary:
    'DawnSpar is the independent app studio I founded and own. It is the name my apps are published under, and the home of their guides, their support and everything I build next.',
  /** The three rules DawnSpar publishes on its own About page. */
  principles: [
    { title: 'Focused', body: 'Each app does one job well instead of trying to do everything.' },
    { title: 'Private by design', body: 'No accounts, and your training data stays on your phone.' },
    { title: 'Honest', body: 'I describe what the apps actually do, and say clearly when an app shows ads.' },
  ],
} as const;

/* ────────────────────────────────────────────────────────────
   Focus — what Salim works on
   ──────────────────────────────────────────────────────────── */

export type FocusArea = { title: string; body: string; icon: LucideIcon; tone: 'blue' | 'purple' | 'emerald' };

export const focus: FocusArea[] = [
  {
    title: 'Mobile app development',
    body: 'I take an app from the first screen to the store listing, then keep it updated. Design, build, release, support — one person owns all of it.',
    icon: Smartphone,
    tone: 'blue',
  },
  {
    title: 'AI-assisted development',
    body: 'I build with AI coding tools — vibe coding. It lets one developer move at the pace of a small team. The decision about what ships stays mine.',
    icon: Bot,
    tone: 'purple',
  },
  {
    title: 'Cybersecurity',
    body: 'I am cybersecurity certified, and it sets my defaults: no account where none is needed, a clear privacy policy for every app, camera analysis that stays on the device.',
    icon: ShieldCheck,
    tone: 'emerald',
  },
  {
    title: 'Growing my own products',
    body: 'Publishing is the start, not the finish. Store listings, guides and steady iteration are how DawnSpar’s apps reach the people they are built for.',
    icon: TrendingUp,
    tone: 'blue',
  },
];

/* ────────────────────────────────────────────────────────────
   Journey
   ──────────────────────────────────────────────────────────── */

export type Milestone = { title: string; period: string; body: string; icon: LucideIcon };

export const journey: Milestone[] = [
  {
    title: 'Military',
    period: 'Where the standard was set',
    body: 'Military experience taught me to work to a standard, stay steady under pressure and finish what I start. Everything after this borrowed that habit.',
    icon: Medal,
  },
  {
    title: 'Athlete',
    period: 'The long game',
    body: 'Sport and physical training taught me the compounding curve: small work repeated daily beats intensity that quits.',
    icon: Activity,
  },
  {
    title: 'Cybersecurity',
    period: 'Certified',
    body: 'I trained and certified in cybersecurity, and learned to look at software the way someone trying to break it would.',
    icon: ShieldCheck,
  },
  {
    title: 'AI-assisted developer',
    period: 'How I build',
    body: 'I made AI-assisted development my way of working. It is how one person takes a mobile app from an idea to a published release.',
    icon: Bot,
  },
  {
    title: 'Founder of DawnSpar',
    period: 'Now',
    body: 'I founded DawnSpar to publish and grow my own mobile apps. Two boxing apps are live on Google Play; the next ones are in training.',
    icon: Rocket,
  },
];

/** GitHub is fetched server-side. Repos need no auth; contributions need a read-only PAT. */
export const github = {
  username: 'salimelbaye',
  profileUrl: 'https://github.com/salimelbaye',
  revalidateSeconds: 3600,
};

/* ────────────────────────────────────────────────────────────
   Credentials
   ──────────────────────────────────────────────────────────── */

export type Language = { name: string; level: string; /** 1–5, drawn as steps. */ steps: 1 | 2 | 3 | 4 | 5 };

export const credentials = {
  /**
   * TODO(salim): add the exact certificate name, issuer and year when you
   * want them shown. Until then the site states only that you are certified.
   */
  certifications: [
    {
      title: 'Cybersecurity certification',
      detail: 'Certified in cybersecurity.',
    },
  ],
  languages: [
    { name: 'Arabic', level: 'Native', steps: 5 },
    { name: 'French', level: 'Good', steps: 4 },
    { name: 'English', level: 'Intermediate', steps: 3 },
    { name: 'German', level: 'A1', steps: 1 },
    { name: 'Portuguese', level: 'A1', steps: 1 },
  ] satisfies Language[],
  /** Only tools that are visibly in use across Salim's own projects. */
  toolbox: [
    { group: 'Mobile', items: ['Flutter', 'Dart', 'Android', 'Google Play'] },
    { group: 'AI-assisted development', items: ['Claude Code', 'Codex'] },
    { group: 'Web & hosting', items: ['Next.js', 'TypeScript', 'WordPress', 'Cloudflare'] },
    { group: 'Workflow', items: ['Git', 'GitHub'] },
  ],
};
