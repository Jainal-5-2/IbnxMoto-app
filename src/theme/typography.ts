import { TextStyle } from 'react-native';
import { colors } from './colors';

// Reusable text styles. System font is used on purpose.
export const type: Record<string, TextStyle> = {
  screenTitle: { fontSize: 24, fontWeight: '700', color: colors.text },
  sectionHeading: { fontSize: 18, fontWeight: '700', color: colors.text },
  cardTitle: { fontSize: 16, fontWeight: '600', color: colors.text },
  body: { fontSize: 15, lineHeight: 22, color: colors.text },
  caption: { fontSize: 13, lineHeight: 18, color: colors.textSecondary },
  label: { fontSize: 12, fontWeight: '700', color: colors.textSecondary, letterSpacing: 0.4 },
};
