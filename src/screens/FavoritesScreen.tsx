import React from 'react';
import { Text } from 'react-native';
import { ErrorCodeCard, MotorcycleCard, ProblemCard } from '../components/cards';
import { Card, EmptyState, Screen, SectionHeader } from '../components/ui';
import { useNav } from '../navigation/useNav';
import { getErrorCode, getMaintenanceTopic, getMotorcycle, getProblem } from '../services/dataService';
import { useFavorites } from '../storage/FavoritesContext';
import { type } from '../theme';

export default function FavoritesScreen() {
  const nav = useNav();
  const { favorites, loaded } = useFavorites();
  const bikes = favorites.filter((f) => f.type === 'motorcycle').map((f) => getMotorcycle(f.id)).filter(Boolean);
  const problems = favorites.filter((f) => f.type === 'problem').map((f) => getProblem(f.id)).filter(Boolean);
  const errorCodes = favorites.filter((f) => f.type === 'errorCode').map((f) => getErrorCode(f.id)).filter(Boolean);
  const topics = favorites.filter((f) => f.type === 'maintenance').map((f) => getMaintenanceTopic(f.id)).filter(Boolean);

  if (loaded && !bikes.length && !problems.length && !errorCodes.length && !topics.length) {
    return (
      <Screen>
        <EmptyState
          title="No favorites yet"
          message="Open a motorcycle, problem, error code or maintenance topic and tap 'Save to favorites'. Favorites are stored on this device."
        />
      </Screen>
    );
  }
  return (
    <Screen>
      {bikes.length ? <SectionHeader title="Motorcycles" /> : null}
      {bikes.map((m) => <MotorcycleCard key={m!.id} motorcycle={m!} onPress={() => nav.navigate('MotorcycleDetails', { motorcycleId: m!.id })} />)}
      {problems.length ? <SectionHeader title="Problems" /> : null}
      {problems.map((p) => <ProblemCard key={p!.id} problem={p!} onPress={() => nav.navigate('ProblemDetails', { problemId: p!.id })} />)}
      {errorCodes.length ? <SectionHeader title="Error codes" /> : null}
      {errorCodes.map((e) => <ErrorCodeCard key={e!.id} errorCode={e!} onPress={() => nav.navigate('ErrorCodeDetails', { errorCodeId: e!.id })} />)}
      {topics.length ? <SectionHeader title="Maintenance" /> : null}
      {topics.map((t) => (
        <Card key={t!.id} onPress={() => nav.navigate('MaintenanceDetails', { topicId: t!.id })} accessibilityLabel={t!.title}>
          <Text style={type.cardTitle}>{t!.title}</Text>
        </Card>
      ))}
    </Screen>
  );
}