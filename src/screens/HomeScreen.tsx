import React, { useCallback, useState } from 'react';
import { Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { BrandCard } from '../components/cards';
import { Button, Card, Disclaimer, Row, Screen, SearchBar, SectionHeader } from '../components/ui';
import { Icon } from '../components/Icon';
import { useNav } from '../navigation/useNav';
import { getBrands, getMaintenanceTopic, getMotorcycle, getMotorcycleLabel, getProblem } from '../services/dataService';
import { loadRecent } from '../storage/preferencesStorage';
import { APP_NAME, DISCLAIMER } from '../config';
import { colors, spacing, type } from '../theme';
import { FavoriteItem } from '../types';

export default function HomeScreen() {
  const nav = useNav();
  const [recent, setRecent] = useState<FavoriteItem[]>([]);
  useFocusEffect(useCallback(() => { loadRecent().then(setRecent); }, []));
  const go = (tab: string) => (nav as any).navigate(tab);

  const recentRows = recent.map((r) => {
    if (r.type === 'motorcycle') { const m = getMotorcycle(r.id); return m ? { key: 'm' + r.id, title: getMotorcycleLabel(m), go: () => nav.navigate('MotorcycleDetails', { motorcycleId: r.id }) } : null; }
    if (r.type === 'problem') { const p = getProblem(r.id); return p ? { key: 'p' + r.id, title: p.title, go: () => nav.navigate('ProblemDetails', { problemId: r.id }) } : null; }
    const t = getMaintenanceTopic(r.id);
    return t ? { key: 't' + r.id, title: t.title, go: () => nav.navigate('MaintenanceDetails', { topicId: r.id }) } : null;
  }).filter(Boolean) as { key: string; title: string; go: () => void }[];

  return (
    <Screen>
      <Text style={type.screenTitle}>{APP_NAME}</Text>
      <Text style={[type.body, { marginBottom: spacing.lg }]}>Motorcycle troubleshooting and maintenance reference.</Text>
      <SearchBar onPress={() => go('Search')} />
      <View style={{ gap: spacing.md, marginTop: spacing.lg }}>
        <Button icon="bike" label="Browse Motorcycles" onPress={() => nav.navigate('BrandList')} />
        <Button icon="diagnose" variant="secondary" label="Diagnose a Problem" onPress={() => go('Diagnose')} />
      </View>
      <Card style={{ marginTop: spacing.lg }}>
        <Row style={{ alignItems: 'flex-start' }}>
          <Icon name="info" size={18} color={colors.primaryDark} />
          <Text style={[type.caption, { flex: 1 }]}>
            Works offline: all reference content is stored on this device. Calls, SMS and map directions need mobile network service or internet.
          </Text>
        </Row>
      </Card>

      <SectionHeader title="Brands" />
      {getBrands().map((b) => <BrandCard key={b.id} brand={b} onPress={() => nav.navigate('MotorcycleList', { brandId: b.id })} />)}

      <SectionHeader title="Quick links" />
      <View style={{ gap: spacing.md }}>
        <Button variant="outline" icon="book" label="Maintenance guide" onPress={() => nav.navigate('MaintenanceList', {})} />
        <Button variant="outline" icon="phone" label="Contact a mechanic" onPress={() => nav.navigate('MechanicDirectory')} />
        <Button variant="outline" icon="settings" label="About and data" onPress={() => nav.navigate('Settings')} />
      </View>

      {recentRows.length ? (
        <>
          <SectionHeader title="Recently viewed" />
          {recentRows.map((r) => (
            <Card key={r.key} onPress={r.go} accessibilityLabel={r.title}><Text style={type.cardTitle}>{r.title}</Text></Card>
          ))}
        </>
      ) : null}
      <Disclaimer text={DISCLAIMER} />
    </Screen>
  );
}
