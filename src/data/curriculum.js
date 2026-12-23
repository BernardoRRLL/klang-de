import { CURRICULUM_A1 } from './curriculum-a1';
import { CURRICULUM_A2 } from './curriculum-a2';

export const TUTORS = {
  stefan: {
    id: 'stefan',
    name: 'Stefan',
    gender: 'male',
    role: 'Coach de Alemán',
    accentColor: 'from-blue-500 to-indigo-600',
    glowColor: 'shadow-blue-500/30'
  },
  clara: {
    id: 'clara',
    name: 'Clara',
    gender: 'female',
    role: 'Coach de Alemán',
    accentColor: 'from-emerald-400 to-teal-600',
    glowColor: 'shadow-emerald-500/30'
  }
};

export const AVATAR_COLORS = [
  'from-blue-600 to-indigo-700',
  'from-emerald-500 to-teal-700',
  'from-amber-500 to-orange-600',
  'from-rose-500 to-pink-700',
  'from-violet-600 to-purple-800'
];

export const AVATAR_ICONS = ['👤', '⛵', '🏔️', '🚴', '🎯', '🎧', '🦊', '⚡'];

// Currículum combinado: A1 + A2
export const CURRICULUM = [
  ...CURRICULUM_A1,
  ...CURRICULUM_A2
];
