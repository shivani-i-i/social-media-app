export const fallbackProfile = {
  id: 1,
  name: 'Aarav Sharma',
  handle: 'aarav.dev',
  bio: 'Frontend intern building clean interfaces, fast interactions, and reliable product experiences.',
  followers: 1280,
  following: 342,
  location: 'Bengaluru, India',
  website: 'https://github.com',
  avatarInitials: 'AS',
  coverGradient: 'from-cyan-500 via-sky-500 to-blue-600',
};

export const fallbackTweets = [
  {
    id: 1,
    authorId: 1,
    username: 'Aarav Sharma',
    handle: 'aarav.dev',
    avatarInitials: 'AS',
    content:
      'Built a responsive social feed today with React Router, optimistic likes, and a clean mobile-first layout. Shipping small increments keeps the UI stable.',
    imageUrl:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
    likes: 42,
    likedByMe: true,
    comments: 8,
    shares: 3,
    createdAt: '2026-04-13T08:30:00.000Z',
    isOwn: true,
  },
  {
    id: 2,
    authorId: 2,
    username: 'Maya Patel',
    handle: 'mayacodes',
    avatarInitials: 'MP',
    content:
      'Tailwind is at its best when you keep layout decisions close to the component. Less ceremony, faster iteration.',
    imageUrl: null,
    likes: 18,
    likedByMe: false,
    comments: 4,
    shares: 2,
    createdAt: '2026-04-13T07:10:00.000Z',
    isOwn: false,
  },
  {
    id: 3,
    authorId: 3,
    username: 'Rohan Verma',
    handle: 'rohanui',
    avatarInitials: 'RV',
    content:
      'Just finished a design system audit. The biggest improvement was replacing one-off cards with reusable surface primitives.',
    imageUrl: null,
    likes: 31,
    likedByMe: false,
    comments: 6,
    shares: 5,
    createdAt: '2026-04-13T06:05:00.000Z',
    isOwn: false,
  },
  {
    id: 4,
    authorId: 1,
    username: 'Aarav Sharma',
    handle: 'aarav.dev',
    avatarInitials: 'AS',
    content:
      'The best internship project demo is one that explains tradeoffs clearly: mock API, optimistic updates, loading states, and fallback handling.',
    imageUrl: null,
    likes: 26,
    likedByMe: false,
    comments: 2,
    shares: 1,
    createdAt: '2026-04-12T18:20:00.000Z',
    isOwn: true,
  },
  {
    id: 5,
    authorId: 4,
    username: 'Nina Das',
    handle: 'ninafront',
    avatarInitials: 'ND',
    content:
      'A strong UI usually comes from restraint. Use fewer colors, clearer spacing, and let the hierarchy do the work.',
    imageUrl: null,
    likes: 15,
    likedByMe: false,
    comments: 3,
    shares: 1,
    createdAt: '2026-04-12T14:45:00.000Z',
    isOwn: false,
  },
];

export const trendingTopics = [
  { label: '#ReactJS', posts: '18.2K posts' },
  { label: '#WebDevelopment', posts: '9.4K posts' },
  { label: '#Frontend', posts: '7.8K posts' },
  { label: '#AI', posts: '24.1K posts' },
  { label: '#JavaScript', posts: '33.6K posts' },
];

export const primaryNavItems = [
  { label: 'Home', to: '/' },
  { label: 'Explore', to: '/explore' },
  { label: 'Notifications', to: '/notifications' },
  { label: 'Messages', to: '/messages' },
  { label: 'Bookmarks', to: '/bookmarks' },
  { label: 'Profile', to: '/profile' },
  { label: 'Settings', to: '/settings' },
];