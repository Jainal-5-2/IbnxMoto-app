import React from 'react';
import * as Lucide from 'lucide-react-native';
import { colors } from '../theme';

// Icon names differ slightly between lucide versions (e.g. Home/House), so we try alternatives.
const NAMES: Record<string, string[]> = {
  home: ['House', 'Home'], diagnose: ['Stethoscope', 'Activity'], search: ['Search'], heart: ['Heart'],
  wrench: ['Wrench'], bike: ['Bike'], chevron: ['ChevronRight'], back: ['ChevronLeft'], phone: ['Phone'],
  sms: ['MessageSquare', 'MessageCircle'], pin: ['MapPin'], warning: ['TriangleAlert', 'AlertTriangle'],
  stop: ['OctagonAlert', 'AlertOctagon', 'ShieldAlert'], info: ['Info'], check: ['Check'], settings: ['Settings'],
  book: ['BookOpen'], list: ['List'], star: ['Star'],
};

export type IconName = keyof typeof NAMES;

export function Icon({ name, size = 20, color = colors.text }: { name: IconName; size?: number; color?: string }) {
  const lib = Lucide as unknown as Record<string, React.ComponentType<{ size?: number; color?: string }>>;
  const found = NAMES[name]?.find((n) => lib[n]);
  if (!found) return null;
  const C = lib[found];
  return <C size={size} color={color} />;
}
