import React, { useMemo, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ErrorCodeCard } from '../components/cards';
import { EmptyState, Row, Screen, SearchBar } from '../components/ui';
import {
  getBrands, getErrorCodesForMotorcycle, getMotorcycle, getMotorcycleLabel,
} from '../services/dataService';
import { colors, minTouch, radius, spacing, type } from '../theme';
import { RootStackParamList } from '../types';

export default function ErrorCodeListScreen({ navigation, route }: NativeStackScreenProps<RootStackParamList, 'ErrorCodeList'>) {
  const motorcycleId = route.params?.motorcycleId;
  const bike = motorcycleId ? getMotorcycle(motorcycleId) : undefined;
  const allForScope = useMemo(() => getErrorCodesForMotorcycle(motorcycleId), [motorcycleId]);

  const [query, setQuery] = useState('');
  const [brandId, setBrandId] = useState<string | undefined>(undefined);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allForScope.filter((e) => {
      if (!motorcycleId && brandId) {
        const matchesBrand = e.motorcycleIds.some((mid) => getMotorcycle(mid)?.brandId === brandId);
        if (!matchesBrand) return false;
      }
      if (!q) return true;
      const hay = [
        e.code, e.title, e.system ?? '', e.blinkPattern ?? '', e.description,
        ...e.symptoms, ...e.keywords,
      ].join(' ').toLowerCase();
      return hay.includes(q);
    });
  }, [allForScope, brandId, motorcycleId, query]);

  return (
    <Screen>
      {bike ? (
        <Text style={[type.caption, { marginBottom: spacing.sm }]}>
          Showing error codes for {getMotorcycleLabel(bike)}
        </Text>
      ) : null}

      <SearchBar
        value={query}
        onChangeText={setQuery}
        placeholder="Search code (e.g. 12, P0112), blink or symptom"
      />

      {!motorcycleId ? (
        <Row style={{ flexWrap: 'wrap', marginTop: spacing.md }}>
          {[{ id: undefined, name: 'All' }, ...getBrands()].map((b) => {
            const active = b.id === brandId;
            return (
              <Pressable
                key={b.id ?? 'all'}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                onPress={() => setBrandId(b.id)}
                style={{
                  minHeight: minTouch - 8,
                  justifyContent: 'center',
                  paddingHorizontal: spacing.md,
                  borderRadius: radius.lg,
                  borderWidth: 1,
                  borderColor: active ? colors.primary : colors.border,
                  backgroundColor: active ? '#FFEDD5' : colors.surface,
                }}
              >
                <Text style={[type.caption, { color: colors.text, fontWeight: active ? '700' : '400' }]}>
                  {b.name}
                </Text>
              </Pressable>
            );
          })}
        </Row>
      ) : null}

      <View style={{ marginTop: spacing.md }}>
        {!allForScope.length ? (
          <EmptyState
            title="No error codes yet"
            message="No reviewed error codes have been added for this selection yet. Refer to your manufacturer's service or owner's manual."
          />
        ) : !filtered.length ? (
          <EmptyState
            title="No matching error codes"
            message="Try clearing the search text or changing the brand filter."
          />
        ) : (
          filtered.map((e) => (
            <ErrorCodeCard
              key={e.id}
              errorCode={e}
              onPress={() => navigation.navigate('ErrorCodeDetails', { errorCodeId: e.id, motorcycleId })}
            />
          ))
        )}
      </View>
    </Screen>
  );
}