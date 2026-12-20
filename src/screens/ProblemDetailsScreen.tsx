import React, { useEffect } from 'react';
import { Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { DifficultyBadge, ReviewBadge } from '../components/cards';
import { ContactMechanic } from '../components/ContactMechanic';
import { FavoriteButton } from '../components/FavoriteButton';
import { Badge, BulletList, Card, Disclaimer, NumberedList, Row, SafetyNotice, Screen, SectionHeader } from '../components/ui';
import { getCategory, getMotorcycle, getMotorcycleLabel, getProblem, getSources } from '../services/dataService';
import { pushRecent } from '../storage/preferencesStorage';
import { DISCLAIMER } from '../config';
import { spacing, type } from '../theme';
import { RootStackParamList } from '../types';

export default function ProblemDetailsScreen({ navigation, route }: NativeStackScreenProps<RootStackParamList, 'ProblemDetails'>) {
  const p = getProblem(route.params.problemId);
  useEffect(() => { if (p) pushRecent({ type: 'problem', id: p.id }); }, [p]);
  if (!p) return <Screen><Text style={type.body}>Problem not found.</Text></Screen>;

  const bikes = p.motorcycleIds.map(getMotorcycle).filter(Boolean).map((m) => getMotorcycleLabel(m!));
  return (
    <Screen>
      {/* 1. Title and applicability */}
      <Text style={type.screenTitle}>{p.title}</Text>
      <Row style={{ marginTop: spacing.sm, flexWrap: 'wrap' }}>
        <Badge label={getCategory(p.categoryId)?.name ?? ''} />
        <DifficultyBadge difficulty={p.difficulty} />
        <ReviewBadge status={p.reviewStatus} />
      </Row>
      <Text style={[type.caption, { marginTop: spacing.sm }]}>Applies to: {bikes.join('; ')}</Text>

      {/* 2. Short explanation */}
      <Text style={[type.body, { marginTop: spacing.md }]}>{p.description}</Text>

      {/* 3-6 */}
      <SectionHeader title="Symptoms" /><BulletList items={p.symptoms} />
      <SectionHeader title="Possible causes" subtitle="These are possibilities, not confirmed faults." /><BulletList items={p.possibleCauses} />
      <SectionHeader title="Diagnostic checks" subtitle="Do them in this order." /><NumberedList items={p.diagnosticSteps} />
      <SectionHeader title="Recommended solutions" /><BulletList items={p.solutions} />

      {/* 7. Difficulty and tools */}
      <SectionHeader title="Difficulty and tools" />
      <Card>
        <Row><DifficultyBadge difficulty={p.difficulty} /></Row>
        <Text style={[type.label, { marginTop: spacing.md }]}>TOOLS AND PARTS</Text>
        <BulletList items={p.tools.length ? p.tools : ['None listed']} />
      </Card>

      {/* 8. Safety warnings */}
      <SectionHeader title="Safety warnings and stop conditions" />
      {p.warnings.length ? <SafetyNotice title="Read before you start" tone="danger" items={p.warnings} /> : <Text style={type.body}>No specific warnings listed. Use normal workshop safety.</Text>}

      {/* 9. Contact a mechanic */}
      <View style={{ marginTop: spacing.lg }}><ContactMechanic emphasized={p.difficulty === 'advanced'} /></View>
      <FavoriteButton type="problem" id={p.id} />

      {p.relatedProblemIds.length ? (
        <>
          <SectionHeader title="Related problems" />
          {p.relatedProblemIds.map((id) => {
            const r = getProblem(id);
            return r ? (
              <Card key={id} onPress={() => navigation.push('ProblemDetails', { problemId: id })} accessibilityLabel={r.title}>
                <Text style={type.cardTitle}>{r.title}</Text>
              </Card>
            ) : null;
          })}
        </>
      ) : null}

      <SectionHeader title="Sources" />
      {getSources(p.sourceIds).map((s) => (
        <Text key={s.id} style={[type.caption, { marginBottom: spacing.xs }]}>{s.title} ({s.publisher}), checked {s.lastChecked}</Text>
      ))}
      <Disclaimer text={DISCLAIMER} />
    </Screen>
  );
}
