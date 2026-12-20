import React from 'react';
import { Text, View } from 'react-native';
import { Button, Card } from './ui';
import { useNav } from '../navigation/useNav';
import { spacing, type } from '../theme';

/** Shown on problem and diagnosis screens when a repair may be beyond the user. */
export function ContactMechanic({ emphasized }: { emphasized?: boolean }) {
  const nav = useNav();
  return (
    <Card>
      <Text style={type.cardTitle}>Can't do this repair?</Text>
      <Text style={[type.caption, { marginVertical: spacing.sm }]}>
        If you are unsure, the repair needs tools you do not have, or any warning above applies, have a qualified mechanic or an authorized service center handle it.
      </Text>
      <View>
        <Button label="Contact a mechanic" icon="phone" variant={emphasized ? 'primary' : 'secondary'} onPress={() => nav.navigate('MechanicDirectory')} />
      </View>
    </Card>
  );
}
