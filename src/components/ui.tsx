import React from 'react';
import {
  Pressable, ScrollView, StyleProp, StyleSheet, Text, TextInput, View, ViewStyle,
} from 'react-native';
import { colors, minTouch, radius, spacing, type } from '../theme';
import { Icon, IconName } from './Icon';

/** Standard screen wrapper with padding and background. */
export function Screen({ children, scroll = true, style }: { children: React.ReactNode; scroll?: boolean; style?: StyleProp<ViewStyle> }) {
  if (!scroll) return <View style={[s.screen, style]}>{children}</View>;
  return (
    <ScrollView style={s.flex} contentContainerStyle={[s.screenContent, style]} keyboardShouldPersistTaps="handled">
      {children}
    </ScrollView>
  );
}

export function Button({
  label, onPress, variant = 'primary', icon, disabled, style,
}: {
  label: string; onPress: () => void; variant?: 'primary' | 'secondary' | 'danger' | 'outline'; icon?: IconName;
  disabled?: boolean; style?: StyleProp<ViewStyle>;
}) {
  const bg = variant === 'primary' ? colors.primary : variant === 'danger' ? colors.danger : variant === 'secondary' ? colors.darkSurface : colors.surface;
  const fg = variant === 'primary' ? colors.onPrimary : variant === 'outline' ? colors.text : '#FFFFFF';
  return (
    <Pressable
      accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ disabled }} disabled={disabled} onPress={onPress}
      style={({ pressed }) => [s.button, { backgroundColor: bg, opacity: disabled ? 0.5 : pressed ? 0.85 : 1 }, variant === 'outline' && s.outline, style]}
    >
      {icon ? <Icon name={icon} size={18} color={fg} /> : null}
      <Text style={[s.buttonText, { color: fg }]}>{label}</Text>
    </Pressable>
  );
}

export function Card({ children, onPress, style, accessibilityLabel }: {
  children: React.ReactNode; onPress?: () => void; style?: StyleProp<ViewStyle>; accessibilityLabel?: string;
}) {
  if (!onPress) return <View style={[s.card, style]}>{children}</View>;
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={accessibilityLabel} onPress={onPress}
      style={({ pressed }) => [s.card, { opacity: pressed ? 0.85 : 1 }, style]}>
      {children}
    </Pressable>
  );
}

export type Tone = 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
const toneColors: Record<Tone, { bg: string; fg: string }> = {
  neutral: { bg: colors.border, fg: colors.text },
  primary: { bg: '#FFEDD5', fg: colors.primaryDark },
  success: { bg: colors.successBg, fg: '#14532D' },
  warning: { bg: colors.warningBg, fg: colors.warningText },
  danger: { bg: colors.dangerBg, fg: colors.dangerText },
};

/** Badges always carry a text label, so meaning never depends on colour alone. */
export function Badge({ label, tone = 'neutral', icon }: { label: string; tone?: Tone; icon?: IconName }) {
  const t = toneColors[tone];
  return (
    <View style={[s.badge, { backgroundColor: t.bg }]}>
      {icon ? <Icon name={icon} size={12} color={t.fg} /> : null}
      <Text style={[s.badgeText, { color: t.fg }]}>{label}</Text>
    </View>
  );
}

export function SearchBar({ value, onChangeText, placeholder = 'Search brands, models, problems', onPress, autoFocus }: {
  value?: string; onChangeText?: (t: string) => void; placeholder?: string; onPress?: () => void; autoFocus?: boolean;
}) {
  const inner = (
    <View style={s.search}>
      <Icon name="search" size={18} color={colors.textSecondary} />
      {onPress ? (
        <Text style={[type.body, { color: colors.textSecondary, flex: 1 }]}>{placeholder}</Text>
      ) : (
        <TextInput
          style={s.searchInput} value={value} onChangeText={onChangeText} placeholder={placeholder}
          placeholderTextColor={colors.textSecondary} autoFocus={autoFocus} returnKeyType="search"
          accessibilityLabel="Search" autoCorrect={false}
        />
      )}
    </View>
  );
  return onPress ? <Pressable accessibilityRole="search" accessibilityLabel={placeholder} onPress={onPress}>{inner}</Pressable> : inner;
}

export function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <View style={{ marginTop: spacing.xl, marginBottom: spacing.sm }}>
      <Text style={type.sectionHeading} accessibilityRole="header">{title}</Text>
      {subtitle ? <Text style={type.caption}>{subtitle}</Text> : null}
    </View>
  );
}

export function EmptyState({ title, message, action }: { title: string; message: string; action?: React.ReactNode }) {
  return (
    <View style={s.empty}>
      <Icon name="info" size={28} color={colors.textSecondary} />
      <Text style={[type.cardTitle, { marginTop: spacing.sm, textAlign: 'center' }]}>{title}</Text>
      <Text style={[type.caption, { marginTop: spacing.xs, textAlign: 'center' }]}>{message}</Text>
      {action ? <View style={{ marginTop: spacing.lg, alignSelf: 'stretch' }}>{action}</View> : null}
    </View>
  );
}

/** Safety notice: bordered, with an icon and a text title (not colour-only). */
export function SafetyNotice({ title = 'Safety', items, tone = 'warning' }: { title?: string; items: string[]; tone?: 'warning' | 'danger' }) {
  if (!items.length) return null;
  const danger = tone === 'danger';
  return (
    <View style={[s.notice, { backgroundColor: danger ? colors.dangerBg : colors.warningBg, borderColor: danger ? colors.danger : colors.warning }]}
      accessible accessibilityRole="alert">
      <View style={s.row}>
        <Icon name={danger ? 'stop' : 'warning'} size={18} color={danger ? colors.dangerText : colors.warningText} />
        <Text style={[type.cardTitle, { color: danger ? colors.dangerText : colors.warningText }]}>{title}</Text>
      </View>
      {items.map((t, i) => (
        <Text key={i} style={[type.body, { color: danger ? colors.dangerText : colors.warningText, marginTop: spacing.xs }]}>{'\u2022 '}{t}</Text>
      ))}
    </View>
  );
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <View>
      {items.map((t, i) => (
        <View key={i} style={s.listRow}>
          <Text style={[type.body, { width: 16 }]}>{'\u2022'}</Text>
          <Text style={[type.body, s.flex]}>{t}</Text>
        </View>
      ))}
    </View>
  );
}

export function NumberedList({ items }: { items: string[] }) {
  return (
    <View>
      {items.map((t, i) => (
        <View key={i} style={s.listRow}>
          <View style={s.num}><Text style={s.numText}>{i + 1}</Text></View>
          <Text style={[type.body, s.flex]}>{t}</Text>
        </View>
      ))}
    </View>
  );
}

export function Disclaimer({ text }: { text: string }) {
  return <Text style={[type.caption, { marginTop: spacing.xl, textAlign: 'center' }]}>{text}</Text>;
}

export function Row({ children, style }: { children: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[s.row, style]}>{children}</View>;
}

const s = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  screen: { flex: 1, backgroundColor: colors.background, padding: spacing.lg },
  screenContent: { padding: spacing.lg, paddingBottom: spacing.xxl * 2 },
  button: { minHeight: minTouch, borderRadius: radius.md, paddingHorizontal: spacing.lg, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.sm },
  outline: { borderWidth: 1, borderColor: colors.border },
  buttonText: { fontSize: 16, fontWeight: '700' },
  card: { backgroundColor: colors.surface, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, padding: spacing.lg, marginBottom: spacing.md },
  badge: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: spacing.sm, paddingVertical: 3, borderRadius: radius.sm, alignSelf: 'flex-start' },
  badgeText: { fontSize: 12, fontWeight: '700' },
  search: { minHeight: minTouch, flexDirection: 'row', alignItems: 'center', gap: spacing.sm, backgroundColor: colors.surface, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, paddingHorizontal: spacing.md },
  searchInput: { flex: 1, fontSize: 16, color: colors.text, minHeight: minTouch },
  empty: { alignItems: 'center', padding: spacing.xl },
  notice: { borderWidth: 1, borderRadius: radius.md, padding: spacing.md, marginTop: spacing.md },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  listRow: { flexDirection: 'row', alignItems: 'flex-start', marginTop: spacing.sm },
  num: { width: 24, height: 24, borderRadius: 12, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', marginRight: spacing.sm, marginTop: 1 },
  numText: { fontSize: 12, fontWeight: '800', color: colors.onPrimary },
});
