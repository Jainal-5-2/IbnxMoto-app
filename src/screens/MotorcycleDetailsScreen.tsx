import React, { useEffect } from 'react';
import { Image, ImageSourcePropType, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ReviewBadge } from '../components/cards';
import { ContactMechanic } from '../components/ContactMechanic';
import { FavoriteButton } from '../components/FavoriteButton';
import { Badge, Button, Card, Row, Screen, SectionHeader, SafetyNotice } from '../components/ui';
import { getBrand, getFlowsForMotorcycle, getMaintenanceForMotorcycle, getMotorcycle, getProblemsForMotorcycle, getSources } from '../services/dataService';
import { pushRecent } from '../storage/preferencesStorage';
import { spacing, type } from '../theme';
import { RootStackParamList } from '../types';

const MOTORCYCLE_IMAGES: Record<string, ImageSourcePropType> = {
  "honda-click-125i-ph": require('../../assets/motorcycles/honda-click-125i-ph.jpeg'),
  "honda-general": require('../../assets/honda.png'),
  "yamaha-mio-i-125": require('../../assets/motorcycles/yamaha-mio-i-125.jpeg'),
  "yamaha-aerox-155": require('../../assets/motorcycles/yamaha-aerox-155.jpeg'),
  "yamaha-general": require('../../assets/yamaha.png'),
  "suzuki-raider-r150-fi": require('../../assets/motorcycles/suzuki-raider-r150-fi.png'),
  "suzuki-burgman-street": require('../../assets/motorcycles/suzuki-burgman-street.png'),
  "kawasaki-rouser-ns125-fi": require('../../assets/motorcycles/kawasaki-rouser-ns125-fi.png'),
  "kawasaki-barako-ii": require('../../assets/motorcycles/kawasaki-barako-ii.png'),
};

export default function MotorcycleDetailsScreen({ navigation, route }: NativeStackScreenProps<RootStackParamList, 'MotorcycleDetails'>) {
  const m = getMotorcycle(route.params.motorcycleId);
  useEffect(() => { if (m) pushRecent({ type: 'motorcycle', id: m.id }); }, [m]);
  if (!m) return <Screen><Text style={type.body}>Motorcycle not found.</Text></Screen>;

  const brand = getBrand(m.brandId)?.name ?? '';
  const problems = getProblemsForMotorcycle(m.id);
  const flows = getFlowsForMotorcycle(m.id);
  const topics = getMaintenanceForMotorcycle(m.id);
  const imageSource = MOTORCYCLE_IMAGES[m.id];

  return (
    <Screen>
      {imageSource ? (
        <Image
          source={imageSource}
          style={styles.heroImage}
          resizeMode="cover"
          accessibilityLabel={`${brand} ${m.name}`}
        />
      ) : (
        <View style={styles.placeholder}>
          <Text style={type.caption}>No photo available</Text>
        </View>
      )}

      <Text style={type.screenTitle}>{brand} {m.name}</Text>
      {m.variant ? <Text style={type.body}>{m.variant}</Text> : null}
      <Row style={{ marginTop: spacing.sm, flexWrap: 'wrap' }}>
        <Badge label={m.isGeneral ? 'General guidance' : m.category} />
        {m.displacementCc ? <Badge label={`${m.displacementCc} cc`} /> : null}
        <ReviewBadge status={m.reviewStatus} />
      </Row>
      {m.displacementNote ? <Text style={[type.caption, { marginTop: spacing.sm }]}>{m.displacementNote}</Text> : null}
      <Card style={{ marginTop: spacing.lg }}>
        <Text style={type.label}>SUPPORTED YEARS / GENERATION</Text>
        <Text style={type.body}>{m.supportedYears?.length ? m.supportedYears.join(', ') : 'Not verified'}</Text>
        {m.yearNote ? <Text style={[type.caption, { marginTop: spacing.xs }]}>{m.yearNote}</Text> : null}
      </Card>

      <View style={{ gap: spacing.md, marginTop: spacing.sm }}>
        <Button icon="wrench" label={`View common problems (${problems.length})`} onPress={() => navigation.navigate('ProblemCategory', { motorcycleId: m.id })} />
        <Button icon="book" variant="outline" label={`Maintenance guide (${topics.length})`} onPress={() => navigation.navigate('MaintenanceList', { motorcycleId: m.id })} />
        <FavoriteButton type="motorcycle" id={m.id} />
      </View>

      {!problems.length ? (
        <SafetyNotice title="No troubleshooting content yet" tone="warning"
          items={['No reviewed problems have been added for this model. Use your owner\'s manual, or contact a mechanic.']} />
      ) : null}

      {flows.length ? (
        <>
          <SectionHeader title="Guided diagnosis" />
          {flows.map((f) => (
            <Card key={f.id} onPress={() => navigation.navigate('DiagnosisQuestion', { flowId: f.id, motorcycleId: m.id })} accessibilityLabel={f.title}>
              <Text style={type.cardTitle}>{f.title}</Text>
              <Text style={type.caption}>{f.description}</Text>
            </Card>
          ))}
        </>
      ) : null}

      {m.specs.length ? (
        <>
          <SectionHeader title="Specifications" subtitle="Verified against the source listed below." />
          <Card>
            {m.specs.map((s, i) => (
              <View key={i} style={{ marginTop: i ? spacing.md : 0 }}>
                <Text style={type.label}>{s.label.toUpperCase()}</Text>
                <Text style={type.body}>{s.value}</Text>
              </View>
            ))}
          </Card>
        </>
      ) : null}

      <SectionHeader title="Sources" />
      {getSources(m.sourceIds).map((s) => (
        <Text key={s.id} style={[type.caption, { marginBottom: spacing.xs }]}>{s.title} ({s.publisher}), checked {s.lastChecked}</Text>
      ))}
      <View style={{ marginTop: spacing.lg }}><ContactMechanic /></View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  heroImage: {
    width: '100%',
    height: 220,
    borderRadius: 16,
    marginBottom: spacing.lg,
    backgroundColor: '#F1F5F9',
  },
  placeholder: {
    width: '100%',
    height: 220,
    borderRadius: 16,
    marginBottom: spacing.lg,
    backgroundColor: '#F1F5F9',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
});