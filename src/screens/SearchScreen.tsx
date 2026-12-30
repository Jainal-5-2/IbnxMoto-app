import React, { useMemo, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Card, EmptyState, Row, Screen, SearchBar } from '../components/ui';
import { Badge } from '../components/ui';
import { useNav } from '../navigation/useNav';
import { search, SearchKind, SearchResult } from '../services/searchService';
import { colors, minTouch, radius, spacing, type } from '../theme';

const FILTERS: { label: string; kind?: SearchKind }[] = [
  { label: 'All' }, { label: 'Brands', kind: 'brand' }, { label: 'Models', kind: 'motorcycle' },
  { label: 'Problems', kind: 'problem' }, { label: 'Error codes', kind: 'errorCode' }, { label: 'Maintenance', kind: 'maintenance' },
];

export default function SearchScreen() {
  const nav = useNav();
  const [q, setQ] = useState('');
  const [kind, setKind] = useState<SearchKind | undefined>(undefined);
  const results = useMemo(() => search(q, kind), [q, kind]);

  const open = (r: SearchResult) => {
    if (r.kind === 'brand') nav.navigate('MotorcycleList', { brandId: r.id });
    else if (r.kind === 'motorcycle') nav.navigate('MotorcycleDetails', { motorcycleId: r.id });
    else if (r.kind === 'problem') nav.navigate('ProblemDetails', { problemId: r.id, motorcycleId: r.motorcycleId });
    else if (r.kind === 'errorCode') nav.navigate('ErrorCodeDetails', { errorCodeId: r.id, motorcycleId: r.motorcycleId });
    else nav.navigate('MaintenanceDetails', { topicId: r.id });
  };

  return (
    <Screen>
      <SearchBar value={q} onChangeText={setQ} />
      <Row style={{ flexWrap: 'wrap', marginVertical: spacing.md }}>
        {FILTERS.map((f) => {
          const active = f.kind === kind;
          return (
            <Pressable key={f.label} accessibilityRole="button" accessibilityState={{ selected: active }} onPress={() => setKind(f.kind)}
              style={{
                minHeight: minTouch - 8, justifyContent: 'center', paddingHorizontal: spacing.md, borderRadius: radius.lg, borderWidth: 1,
                borderColor: active ? colors.primary : colors.border, backgroundColor: active ? '#FFEDD5' : colors.surface
              }}>
              <Text style={[type.caption, { color: colors.text, fontWeight: active ? '700' : '400' }]}>{f.label}</Text>
            </Pressable>
          );
        })}
      </Row>
      {!q.trim() ? (
        <EmptyState title="Search works offline" message="Try 'won't start', 'overheating', 'battery', 'Click' or 'Honda'." />
      ) : results.length ? results.map((r) => (
        <Card key={r.kind + r.id} onPress={() => open(r)} accessibilityLabel={r.title}>
          <View style={{ gap: 4 }}>
            <Text style={type.cardTitle}>{r.title}</Text>
            <Text style={type.caption}>{r.subtitle}</Text>
            <Badge
              label={
                r.kind === 'motorcycle'
                  ? 'Model'
                  : r.kind === 'errorCode'
                    ? 'Error code'
                    : r.kind.charAt(0).toUpperCase() + r.kind.slice(1)
              }
            />
          </View>
        </Card>
      )) : (
        <EmptyState title="No results" message="Try fewer or different words, or check the spelling." />
      )}
    </Screen>
  );
}
