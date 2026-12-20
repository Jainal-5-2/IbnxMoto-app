import React from 'react';
import { Text } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MechanicCard } from '../components/cards';
import { Card, EmptyState, Row, Screen } from '../components/ui';
import { Icon } from '../components/Icon';
import { getMechanicMeta, getMechanics } from '../services/dataService';
import { colors, type } from '../theme';
import { RootStackParamList } from '../types';

export default function MechanicDirectoryScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'MechanicDirectory'>) {
  const meta = getMechanicMeta();
  const list = getMechanics();
  return (
    <Screen>
      <Card>
        <Text style={type.label}>COVERAGE AREA</Text>
        <Text style={type.body}>{meta.coverageArea ?? 'Not defined yet'}</Text>
        <Text style={[type.label, { marginTop: 8 }]}>DIRECTORY LAST VERIFIED</Text>
        <Text style={type.body}>{meta.lastVerified ?? 'Not verified yet'}</Text>
      </Card>
      <Card>
        <Row style={{ alignItems: 'flex-start' }}>
          <Icon name="info" size={18} color={colors.primaryDark} />
          <Text style={[type.caption, { flex: 1 }]}>
            You can view this list offline. Calling and SMS need mobile network service. Directions may need internet. Listings do not mean a shop is open, available, certified or endorsed.
          </Text>
        </Row>
      </Card>
      {list.length ? list.map((m) => <MechanicCard key={m.id} mechanic={m} onPress={() => navigation.navigate('MechanicDetails', { mechanicId: m.id })} />) : (
        <EmptyState title="No listings yet"
          message="No mechanics are listed in this app yet. Please look for a reputable local motorcycle repair shop, or an authorized service center for your brand. Your owner's manual or the brand's official website can help." />
      )}
    </Screen>
  );
}
