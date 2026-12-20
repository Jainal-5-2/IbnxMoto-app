import React from 'react';
import { Text } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ContactMechanic } from '../components/ContactMechanic';
import { Button, Card, EmptyState, Screen } from '../components/ui';
import { getCategoriesForMotorcycle, getMotorcycle, getProblemsForMotorcycle } from '../services/dataService';
import { spacing, type } from '../theme';
import { RootStackParamList } from '../types';
import { View } from 'react-native';

export default function ProblemCategoryScreen({ navigation, route }: NativeStackScreenProps<RootStackParamList, 'ProblemCategory'>) {
  const { motorcycleId } = route.params;
  const bike = getMotorcycle(motorcycleId);
  const cats = getCategoriesForMotorcycle(motorcycleId);
  const total = getProblemsForMotorcycle(motorcycleId).length;
  if (!cats.length) {
    return (
      <Screen>
        <EmptyState title="No problems listed" message={`No reviewed problems have been added for ${bike?.name ?? 'this model'} yet. Check your owner's manual, or contact a mechanic.`} />
        <ContactMechanic />
      </Screen>
    );
  }
  return (
    <Screen>
      <Button label={`All problems (${total})`} onPress={() => navigation.navigate('ProblemList', { motorcycleId })} />
      <View style={{ height: spacing.lg }} />
      {cats.map((c) => (
        <Card key={c.id} onPress={() => navigation.navigate('ProblemList', { motorcycleId, categoryId: c.id })} accessibilityLabel={c.name}>
          <Text style={type.cardTitle}>{c.name}</Text>
          <Text style={type.caption}>{getProblemsForMotorcycle(motorcycleId, c.id).length} problem(s)</Text>
        </Card>
      ))}
    </Screen>
  );
}
