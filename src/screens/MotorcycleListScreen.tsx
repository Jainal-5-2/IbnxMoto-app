import React, { useLayoutEffect } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MotorcycleCard } from '../components/cards';
import { EmptyState, Screen } from '../components/ui';
import { getBrand, getMotorcyclesByBrand } from '../services/dataService';
import { RootStackParamList } from '../types';

export default function MotorcycleListScreen({ navigation, route }: NativeStackScreenProps<RootStackParamList, 'MotorcycleList'>) {
  const brand = getBrand(route.params.brandId);
  const bikes = getMotorcyclesByBrand(route.params.brandId);
  useLayoutEffect(() => { navigation.setOptions({ title: brand?.name ?? 'Models' }); }, [navigation, brand]);
  return (
    <Screen>
      {bikes.length ? bikes.map((m) => <MotorcycleCard key={m.id} motorcycle={m} onPress={() => navigation.navigate('MotorcycleDetails', { motorcycleId: m.id })} />)
        : <EmptyState title="No models yet" message="No motorcycle models have been added for this brand." />}
    </Screen>
  );
}
