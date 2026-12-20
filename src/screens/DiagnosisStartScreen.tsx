import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { Badge, Card, EmptyState, Row, Screen, SectionHeader } from '../components/ui';
import { useNav } from '../navigation/useNav';
import { getAllMotorcycles, getBrand, getFlowsForMotorcycle, getMotorcycle, getMotorcycleLabel } from '../services/dataService';
import { spacing, type } from '../theme';

export default function DiagnosisStartScreen() {
  const nav = useNav();
  const [selected, setSelected] = useState<string | null>(null);
  const flows = selected ? getFlowsForMotorcycle(selected) : [];
  const bike = selected ? getMotorcycle(selected) : undefined;

  return (
    <Screen>
      <Text style={type.screenTitle}>Diagnose a problem</Text>
      <Text style={[type.body, { marginTop: spacing.xs }]}>
        Answer a few questions to see possible causes. Results are possibilities, not confirmed faults.
      </Text>

      <SectionHeader title="1. Choose your motorcycle" />
      {getAllMotorcycles().map((m) => (
        <Card key={m.id} onPress={() => setSelected(m.id)} accessibilityLabel={getMotorcycleLabel(m)}
          style={selected === m.id ? { borderColor: '#F97316', borderWidth: 2 } : undefined}>
          <Row>
            <View style={{ flex: 1 }}>
              <Text style={type.cardTitle}>{getBrand(m.brandId)?.name} {m.name}</Text>
              {m.variant ? <Text style={type.caption}>{m.variant}</Text> : null}
            </View>
            {selected === m.id ? <Badge label="Selected" tone="primary" icon="check" /> : null}
          </Row>
        </Card>
      ))}

      {selected ? (
        <>
          <SectionHeader title="2. Choose a guided diagnosis" />
          {flows.length ? flows.map((f) => (
            <Card key={f.id} onPress={() => nav.navigate('DiagnosisQuestion', { flowId: f.id, motorcycleId: selected })} accessibilityLabel={f.title}>
              <Text style={type.cardTitle}>{f.title}</Text>
              <Text style={type.caption}>{f.description}</Text>
              {f.reviewStatus === 'draft' ? <View style={{ marginTop: spacing.sm }}><Badge label="Draft - not yet reviewed" tone="warning" icon="warning" /></View> : null}
            </Card>
          )) : (
            <EmptyState title="No guided diagnosis yet" message={`There is no guided diagnosis for ${bike?.name ?? 'this model'} yet. You can browse its problems instead, or contact a mechanic.`} />
          )}
        </>
      ) : null}
    </Screen>
  );
}
