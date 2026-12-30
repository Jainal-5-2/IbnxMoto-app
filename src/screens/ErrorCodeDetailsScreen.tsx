import React, { useEffect } from 'react';
import { Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { DifficultyBadge, ReviewBadge } from '../components/cards';
import { ContactMechanic } from '../components/ContactMechanic';
import { FavoriteButton } from '../components/FavoriteButton';
import {
  Badge, BulletList, Card, Disclaimer, NumberedList, Row, SafetyNotice, Screen, SectionHeader,
} from '../components/ui';
import { DISCLAIMER } from '../config';
import { getErrorCode, getMotorcycle, getMotorcycleLabel, getProblem, getSources } from '../services/dataService';
import { pushRecent } from '../storage/preferencesStorage';
import { spacing, type } from '../theme';
import { RootStackParamList } from '../types';

export default function ErrorCodeDetailsScreen({ navigation, route }: NativeStackScreenProps<RootStackParamList, 'ErrorCodeDetails'>) {
  const ec = getErrorCode(route.params.errorCodeId);
  useEffect(() => { if (ec) pushRecent({ type: 'errorCode', id: ec.id }); }, [ec]);
  if (!ec) return <Screen><Text style={type.body}>Error code not found.</Text></Screen>;

  const bikes = ec.motorcycleIds.map(getMotorcycle).filter(Boolean).map((m) => getMotorcycleLabel(m!));
  const sources = getSources(ec.sourceIds);

  return (
    <Screen>
      <Row style={{ flexWrap: 'wrap', marginBottom: spacing.xs }}>
        <Badge label={`Code ${ec.code}`} tone="primary" icon="warning" />
        {ec.system ? <Badge label={ec.system} tone="neutral" /> : null}
        <DifficultyBadge difficulty={ec.difficulty} />
        <ReviewBadge status={ec.reviewStatus} />
      </Row>

      <Text style={type.screenTitle}>{ec.title}</Text>
      {bikes.length ? (
        <Text style={[type.caption, { marginTop: spacing.sm }]}>Applies to: {bikes.join('; ')}</Text>
      ) : null}

      {ec.blinkPattern ? (
        <Card style={{ marginTop: spacing.md }}>
          <Text style={type.label}>MIL / BLINK PATTERN</Text>
          <Text style={[type.body, { marginTop: spacing.xs }]}>{ec.blinkPattern}</Text>
        </Card>
      ) : null}

      <Text style={[type.body, { marginTop: spacing.md }]}>{ec.description}</Text>

      <SectionHeader title="Symptoms" />
      <BulletList items={ec.symptoms} />

      <SectionHeader title="Possible causes" subtitle="These are possibilities, not confirmed faults." />
      <BulletList items={ec.possibleCauses} />

      <SectionHeader title="Diagnostic checks" subtitle="Do them in this order." />
      <NumberedList items={ec.diagnosticSteps} />

      <SectionHeader title="Recommended solutions" />
      <BulletList items={ec.solutions} />

      <SectionHeader title="Difficulty and tools" />
      <Card>
        <Row><DifficultyBadge difficulty={ec.difficulty} /></Row>
        <Text style={[type.label, { marginTop: spacing.md }]}>TOOLS AND PARTS</Text>
        <BulletList items={ec.tools.length ? ec.tools : ['None listed']} />
      </Card>

      <SectionHeader title="Safety warnings and stop conditions" />
      {ec.warnings.length ? (
        <SafetyNotice title="Read before you start" tone="danger" items={ec.warnings} />
      ) : (
        <Text style={type.body}>No specific warnings listed. Use normal workshop safety.</Text>
      )}

      <View style={{ marginTop: spacing.lg }}>
        <ContactMechanic emphasized={Boolean(ec.mechanicAdvised) || ec.difficulty === 'advanced'} />
      </View>
      <FavoriteButton type="errorCode" id={ec.id} />

      {ec.relatedProblemIds.length ? (
        <>
          <SectionHeader title="Related problems" />
          {ec.relatedProblemIds.map((id) => {
            const p = getProblem(id);
            return p ? (
              <Card
                key={id}
                onPress={() => navigation.navigate('ProblemDetails', { problemId: id, motorcycleId: route.params.motorcycleId })}
                accessibilityLabel={p.title}
              >
                <Text style={type.cardTitle}>{p.title}</Text>
              </Card>
            ) : null;
          })}
        </>
      ) : null}

      <SectionHeader title="Sources" />
      {sources.length ? (
        sources.map((s) => (
          <Text key={s.id} style={[type.caption, { marginBottom: spacing.xs }]}>
            {s.title} ({s.publisher}), checked {s.lastChecked}
          </Text>
        ))
      ) : (
        <Text style={type.caption}>No verified source added yet.</Text>
      )}

      <Disclaimer text={DISCLAIMER} />
    </Screen>
  );
}