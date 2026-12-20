import React, { useState } from 'react';
import { BrandCard } from '../components/cards';
import { EmptyState, Screen, SearchBar } from '../components/ui';
import { useNav } from '../navigation/useNav';
import { getBrands } from '../services/dataService';
import { spacing } from '../theme';
import { View } from 'react-native';

export default function BrandListScreen() {
  const nav = useNav();
  const [q, setQ] = useState('');
  const brands = getBrands().filter((b) => b.name.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <Screen>
      <SearchBar value={q} onChangeText={setQ} placeholder="Filter brands" />
      <View style={{ height: spacing.lg }} />
      {brands.length ? brands.map((b) => <BrandCard key={b.id} brand={b} onPress={() => nav.navigate('MotorcycleList', { brandId: b.id })} />)
        : <EmptyState title="No brand found" message="Try a different spelling." />}
    </Screen>
  );
}
