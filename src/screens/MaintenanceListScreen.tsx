import React from 'react';
import { Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { DifficultyBadge } from '../components/cards';
import { Card, EmptyState, Screen } from '../components/ui';
import { getMaintenanceForMotorcycle } from '../services/dataService';
import { spacing, type } from '../theme';
import { RootStackParamList } from '../types';

export default function MaintenanceListScreen({ navigation, route }: NativeStackScreenProps<RootStackParamList, 'MaintenanceList'>) {
  const topics = getMaintenanceForMotorcycle(route.params?.motorcycleId);
  if (!topics.length) return <Screen><EmptyState title="No maintenance topics" message="No verified maintenance topics are available for this selection. Use your owner's manual." /></Screen>;
  return (
    <Screen>
      {topics.map((t) => (
        <Card key={t.id} onPress={() => navigation.navigate('MaintenanceDetails', { topicId: t.id })} accessibilityLabel={t.title}>
          <Text style={type.cardTitle}>{t.title}</Text>
          <Text style={[type.caption, { marginVertical: spacing.xs }]}>{t.summary}</Text>
          <View><DifficultyBadge difficulty={t.difficulty} /></View>
        </Card>
      ))}
    </Screen>
  );
}
