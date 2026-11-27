// The NV Crafts apps shown on the site (same list as the game's commercial own ads + Arrow Puzzle).
export type App = { name: string; tagline: string; about: string; icon: string; pkg: string; tag: string; note?: string };

export const APPS: App[] = [
  {
    name: 'Arrow Puzzle: Brain Game',
    tagline: 'Tap the arrows in the right order to clear the board.',
    about: '2,500 calm logic levels, a new Daily Challenge every day and a global leaderboard.',
    icon: '/apps/arrowpuzzle.png',
    pkg: 'com.nvcrafts.arrowpuzzle',
    tag: 'Puzzle game',
  },
  {
    name: 'Naam Jap Counter',
    tagline: 'Just tap & chant.',
    about: 'A simple, peaceful counter for your daily naam jap and mantra practice.',
    icon: '/apps/naamjap.png',
    pkg: 'com.naam.japcounter',
    tag: 'Lifestyle',
    note: '10K+ downloads',
  },
  {
    name: 'Sudoku King',
    tagline: 'Easy, medium & hard puzzles.',
    about: 'Classic sudoku with clean boards, hints and three levels of challenge.',
    icon: '/apps/sudoku.jpg',
    pkg: 'com.ai.sudoku',
    tag: 'Puzzle game',
  },
  {
    name: 'Golden Fish',
    tagline: 'Free the fish, save Goldie!',
    about: 'A playful puzzle adventure: clear the way and guide Goldie to safety.',
    icon: '/apps/goldenfish.jpg',
    pkg: 'com.goldenfish.puzzle',
    tag: 'Casual game',
  },
  {
    name: 'Petal: Period Tracker',
    tagline: 'Know your cycle at a glance.',
    about: 'Track periods, predict your next cycle and keep notes — simply and privately.',
    icon: '/apps/petal.jpg',
    pkg: 'com.petal.periodtracker',
    tag: 'Health',
  },
  {
    name: 'Panko: Study Planner',
    tagline: 'Hit your study goal every day.',
    about: 'Plan study sessions, set daily goals and build a steady study habit.',
    icon: '/apps/panko.jpg',
    pkg: 'com.panko.studyclub',
    tag: 'Education',
  },
];

export const playUrl = (pkg: string) => `https://play.google.com/store/apps/details?id=${pkg}`;
