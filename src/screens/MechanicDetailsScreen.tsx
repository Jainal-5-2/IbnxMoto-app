import React from 'react';
import { Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Button, Card, EmptyState, Screen } from '../components/ui';
import { directionsTo, callMechanic, smsMechanic } from '../services/mechanicService';
import { getMechanic } from '../services/dataService';
import { spacing, type } from '../theme';
import { RootStackParamList } from '../types';

export default function MechanicDetailsScreen({ route }: NativeStackScreenProps<RootStackParamList, 'MechanicDetails'>) {
  const m = getMechanic(route.params.mechanicId);
  if (!m) return <Screen><EmptyState title="Listing not found" message="This listing is no longer in the directory." /></Screen>;
  const where = m.address ?? m.area;
  return (
    <Screen>
      <Text style={type.screenTitle}>{m.name}</Text>
      <Card style={{ marginTop: spacing.md }}>
        {where ? <><Text style={type.label}>ADDRESS / AREA</Text><Text style={type.body}>{where}</Text></> : null}
        {m.phone ? <><Text style={[type.label, { marginTop: spacing.md }]}>PHONE</Text><Text style={type.body}>{m.phone}</Text></> : null}
        {m.services?.length ? <><Text style={[type.label, { marginTop: spacing.md }]}>SERVICES</Text><Text style={type.body}>{m.services.join(', ')}</Text></> : null}
        {m.hours ? <><Text style={[type.label, { marginTop: spacing.md }]}>HOURS (AS VERIFIED)</Text><Text style={type.body}>{m.hours}</Text></> : null}
        {m.notes ? <><Text style={[type.label, { marginTop: spacing.md }]}>NOTES</Text><Text style={type.body}>{m.notes}</Text></> : null}
        <Text style={[type.caption, { marginTop: spacing.md }]}>
          Last verified: {m.lastVerified ?? 'unknown'}{m.source ? ` | Source: ${m.source}` : ''}
        </Text>
      </Card>
      <View style={{ gap: spacing.md }}>
        {m.phone ? <Button icon="phone" label="Call" onPress={() => callMechanic(m.phone!)} /> : null}
        {m.phone ? <Button icon="sms" variant="secondary" label="Send SMS" onPress={() => smsMechanic(m.phone!)} /> : null}
        {where ? <Button icon="pin" variant="outline" label="View address / directions" onPress={() => directionsTo(where)} /> : null}
      </View>
      <Text style={[type.caption, { marginTop: spacing.lg }]}>
        Call and SMS open your phone's apps. You confirm the call or send the message yourself. These need mobile network service. Directions may need internet.
      </Text>
    </Screen>
  );
}
