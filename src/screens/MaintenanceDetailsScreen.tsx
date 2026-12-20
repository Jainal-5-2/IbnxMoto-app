import React, { useEffect } from 'react';
import { Text } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { DifficultyBadge, ReviewBadge } from '../components/cards';
import { ContactMechanic } from '../components/ContactMechanic';
import { FavoriteButton } from '../components/FavoriteButton';
import { Card, Disclaimer, NumberedList, Row, SafetyNotice, Screen, SectionHeader } from '../components/ui';
import { getMaintenanceTopic, getSources } from '../services/dataService';
import { pushRecent } from '../storage/preferencesStorage';
import { DISCLAIMER } from '../config';
import { spacing, type } from '../theme';
import { RootStackParamList } from '../types';
import { View } from 'react-native';

export default function MaintenanceDetailsScreen({ route }: NativeStackScreenProps<RootStackParamList, 'MaintenanceDetails'>) {
  const t = getMaintenanceTopic(route.params.topicId);
  useEffect(() => { if (t) pushRecent({ type: 'maintenance', id: t.id }); }, [t]);
  if (!t) return <Screen><Text style={type.body}>Topic not found.</Text></Screen>;
  return (
    <Screen>
      <Text style={type.screenTitle}>{t.title}</Text>
      <Row style={{ marginTop: spacing.sm, flexWrap: 'wrap' }}><DifficultyBadge difficulty={t.difficulty} /><ReviewBadge status={t.reviewStatus} /></Row>
      <Text style={[type.body, { marginTop: spacing.md }]}>{t.summary}</Text>
      <SectionHeader title="Steps" /><NumberedList items={t.steps} />
      {t.specs.length ? (
        <>
          <SectionHeader title="Specifications" />
          <Card>{t.specs.map((s, i) => (
            <View key={i} style={{ marginTop: i ? spacing.md : 0 }}>
              <Text style={type.label}>{s.label.toUpperCase()}</Text><Text style={type.body}>{s.value}</Text>
            </View>
          ))}</Card>
        </>
      ) : null}
      <SectionHeader title="Interval" /><Text style={type.body}>{t.intervalNote}</Text>
      {t.warnings.length ? <SafetyNotice title="Safety" items={t.warnings} /> : null}
      <View style={{ marginTop: spacing.lg, gap: spacing.md }}><ContactMechanic /><FavoriteButton type="maintenance" id={t.id} /></View>
      <SectionHeader title="Sources" />
      {getSources(t.sourceIds).map((s) => <Text key={s.id} style={type.caption}>{s.title} ({s.publisher}), checked {s.lastChecked}</Text>)}
      <Disclaimer text={DISCLAIMER} />
    </Screen>
  );
}
