import React from 'react';
import { Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ContactMechanic } from '../components/ContactMechanic';
import { Badge, BulletList, Button, Card, Disclaimer, NumberedList, SafetyNotice, Screen, SectionHeader } from '../components/ui';
import { getFlow, getFlowResult, getProblem } from '../services/dataService';
import { DISCLAIMER } from '../config';
import { spacing, type } from '../theme';
import { RootStackParamList } from '../types';

export default function DiagnosisResultsScreen({ navigation, route }: NativeStackScreenProps<RootStackParamList, 'DiagnosisResults'>) {
  const { flowId, resultId } = route.params;
  const flow = getFlow(flowId);
  const r = getFlowResult(flowId, resultId);
  if (!flow || !r) return <Screen><Text style={type.body}>Result not found.</Text></Screen>;
  const stop = r.type === 'stop';

  return (
    <Screen>
      {stop ? (
        <SafetyNotice tone="danger" title="Stop and seek professional help" items={[r.title]} />
      ) : (
        <Badge label="Possible causes - not a confirmed diagnosis" tone="primary" icon="info" />
      )}
      <Text style={[type.screenTitle, { marginTop: spacing.md }]}>{r.title}</Text>
      <Text style={[type.body, { marginTop: spacing.xs }]}>{r.summary}</Text>
      {flow.reviewStatus === 'draft' ? <View style={{ marginTop: spacing.sm }}><Badge label="Draft - not yet reviewed" tone="warning" icon="warning" /></View> : null}

      <SectionHeader title={stop ? 'Why' : 'Possible causes and why they may fit'} />
      {r.causes.map((c, i) => (
        <Card key={i}>
          <Text style={type.cardTitle}>{c.text}</Text>
          {c.why ? <Text style={[type.caption, { marginTop: 2 }]}>{c.why}</Text> : null}
        </Card>
      ))}

      {r.checks.length ? (<><SectionHeader title="Safe checks to try" /><NumberedList items={r.checks} /></>) : null}

      <SectionHeader title="Recommended action" />
      <Text style={type.body}>{r.recommendedAction}</Text>

      {r.problemIds.length ? (
        <>
          <SectionHeader title="Related reference" />
          {r.problemIds.map((id) => {
            const p = getProblem(id);
            return p ? (
              <Card key={id} onPress={() => navigation.navigate('ProblemDetails', { problemId: id, motorcycleId: route.params.motorcycleId })} accessibilityLabel={p.title}>
                <Text style={type.cardTitle}>{p.title}</Text>
                <Text style={type.caption}>Open the full details</Text>
              </Card>
            ) : null;
          })}
        </>
      ) : null}

      <View style={{ marginTop: spacing.lg, gap: spacing.md }}>
        {(r.mechanicAdvised || stop) ? <ContactMechanic emphasized /> : <ContactMechanic />}
        <Button variant="outline" label="Change my answers" onPress={() => navigation.goBack()} />
      </View>
      <Disclaimer text={DISCLAIMER} />
    </Screen>
  );
}
