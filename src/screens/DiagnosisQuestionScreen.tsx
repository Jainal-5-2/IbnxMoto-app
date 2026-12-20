import React, { useLayoutEffect, useMemo, useState } from 'react';
import { Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Badge, Button, Card, Screen } from '../components/ui';
import { getFlow } from '../services/dataService';
import { getQuestion, maxDepth } from '../services/diagnosisService';
import { colors, radius, spacing, type } from '../theme';
import { RootStackParamList } from '../types';

export default function DiagnosisQuestionScreen({ navigation, route }: NativeStackScreenProps<RootStackParamList, 'DiagnosisQuestion'>) {
  const { flowId, motorcycleId } = route.params;
  const flow = getFlow(flowId);
  const [path, setPath] = useState<string[]>(flow ? [flow.startQuestionId] : []);
  const depth = useMemo(() => (flow ? maxDepth(flow) : 1), [flow]);
  useLayoutEffect(() => { navigation.setOptions({ title: flow?.title ?? 'Diagnosis' }); }, [navigation, flow]);

  if (!flow) return <Screen><Text style={type.body}>Diagnosis not found.</Text></Screen>;
  const q = getQuestion(flow, path[path.length - 1]);
  if (!q) return <Screen><Text style={type.body}>Question not found.</Text></Screen>;
  const n = path.length;

  return (
    <Screen>
      {flow.reviewStatus === 'draft' ? <View style={{ marginBottom: spacing.md }}><Badge label="Draft - not yet reviewed" tone="warning" icon="warning" /></View> : null}
      <Text style={type.label}>QUESTION {n} (UP TO {depth})</Text>
      <View style={{ height: 6, backgroundColor: colors.border, borderRadius: radius.sm, marginVertical: spacing.sm }}>
        <View style={{ height: 6, width: `${Math.min(100, (n / depth) * 100)}%`, backgroundColor: colors.primary, borderRadius: radius.sm }} />
      </View>
      <Text style={[type.sectionHeading, { marginTop: spacing.md }]}>{q.text}</Text>
      {q.helper ? <Text style={[type.caption, { marginTop: spacing.xs }]}>{q.helper}</Text> : null}
      <View style={{ marginTop: spacing.lg }}>
        {q.options.map((o, i) => (
          <Card key={i} accessibilityLabel={o.label} onPress={() => {
            if (o.next.resultId) navigation.navigate('DiagnosisResults', { flowId, resultId: o.next.resultId, motorcycleId });
            else if (o.next.questionId) setPath([...path, o.next.questionId]);
          }}>
            <Text style={type.cardTitle}>{o.label}</Text>
          </Card>
        ))}
      </View>
      {n > 1 ? <Button variant="outline" label="Back: change previous answer" onPress={() => setPath(path.slice(0, -1))} /> : null}
    </Screen>
  );
}
