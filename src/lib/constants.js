import {
  UserRound,
  Briefcase,
  Code2,
  FileText,
  FolderGit2,
  MessagesSquare,
  Route,
  Puzzle,
  Users,
  Zap,
} from 'lucide-react';

// Lavender is the only hue: categories are told apart by icon and name, not colour.
const CHIP = 'bg-black/30 text-navy-800 ring-white/[0.14]';

export const CATEGORIES = [
  { name: 'Personal Introduction', short: 'Intro', icon: UserRound, color: CHIP },
  { name: 'HR Interview', short: 'HR', icon: Briefcase, color: CHIP },
  { name: 'Technical', short: 'Technical', icon: Code2, color: CHIP },
  { name: 'Resume-Based', short: 'Resume', icon: FileText, color: CHIP },
  { name: 'Project-Based', short: 'Projects', icon: FolderGit2, color: CHIP },
  { name: 'Behavioral', short: 'Behavioral', icon: MessagesSquare, color: CHIP },
  { name: 'Scenario-Based', short: 'Scenario', icon: Route, color: CHIP },
  { name: 'Problem-Solving', short: 'Problem', icon: Puzzle, color: CHIP },
  { name: 'Leadership & Teamwork', short: 'Leadership', icon: Users, color: CHIP },
  { name: 'Tricky Questions', short: 'Tricky', icon: Zap, color: CHIP },
];

export const CATEGORY_NAMES = CATEGORIES.map((c) => c.name);
export const categoryMeta = (name) => CATEGORIES.find((c) => c.name === name) || CATEGORIES[3];

export const DIFFICULTIES = [
  { name: 'Beginner', desc: 'Fundamentals and straightforward questions', dot: 'bg-lumen/30' },
  { name: 'Intermediate', desc: 'Applied questions needing real examples', dot: 'bg-lumen/55' },
  { name: 'Advanced', desc: 'Depth, trade-offs and edge cases', dot: 'bg-lumen/80' },
  { name: 'Expert', desc: 'System thinking and hard follow-ups', dot: 'bg-lumen shadow-[0_0_6px_rgba(201,179,255,0.8)]' },
];
export const difficultyMeta = (name) => DIFFICULTIES.find((d) => d.name === name) || DIFFICULTIES[1];

export const COUNTS = [10, 20, 30, 50];

export const DEFAULT_CATEGORIES = ['Personal Introduction', 'Technical', 'Resume-Based', 'Project-Based', 'Behavioral', 'Tricky Questions'];

export const MAX_FILE_MB = 5;

// Set at build time for static hosting (e.g. GitHub Pages), where there is no
// backend: the app skips the server entirely and always runs the demo engine.
export const STATIC_DEMO = import.meta.env.VITE_DEMO_ONLY === 'true';
