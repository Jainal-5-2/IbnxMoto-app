import React, { useMemo } from 'react';
import { Text, View } from 'react-native';
import { Button, Card, Disclaimer, Screen, SectionHeader } from '../components/ui';
import { checkDataReferences, getDataStats } from '../services/dataService';
import { clearRecent } from '../storage/preferencesStorage';
import { APP_NAME, DISCLAIMER, SHOW_DRAFT_RECORDS } from '../config';
import { spacing, type } from '../theme';

export default function SettingsScreen() {
  const stats = getDataStats();
  const issues = useMemo(() => checkDataReferences(), []);
  return (
    <Screen>
      <Text style={type.screenTitle}>About {APP_NAME}</Text>
      <Text style={[type.body, { marginTop: spacing.sm }]}>
        An offline motorcycle troubleshooting and maintenance reference. All reference content is bundled with the app. There is no account, backend or AI diagnosis. Diagnoses are rule-based and show possible causes only.
      </Text>
      <SectionHeader title="Data on this device" />
      <Card>
        <Text style={type.body}>{stats.brands} brands, {stats.motorcycles} models/entries</Text>
        <Text style={type.body}>{stats.problems} problems ({stats.draftProblems} draft), {stats.flows} guided diagnoses</Text>
        <Text style={type.body}>{stats.maintenance} maintenance topics, {stats.mechanics} mechanic listings</Text>
        <Text style={[type.caption, { marginTop: spacing.sm }]}>
          Draft records: {SHOW_DRAFT_RECORDS ? 'shown, with a Draft badge (pilot build)' : 'hidden'}
        </Text>
        <Text style={[type.caption, { marginTop: spacing.xs }]}>
          Reference check: {issues.length ? `${issues.length} problem(s) found` : 'all links between records are valid'}
        </Text>
        {issues.map((i, k) => <Text key={k} style={type.caption}>- {i}</Text>)}
        <Text style={type.body}>{stats.errorCodes} error codes ({stats.draftErrorCodes} draft)</Text>
      </Card>
      <SectionHeader title="Privacy" />
      <Text style={type.body}>Favorites and recently viewed items are stored only on this device.</Text>
      <View style={{ marginTop: spacing.lg }}>
        <Button variant="outline" label="Clear recently viewed" onPress={() => { clearRecent(); }} />
      </View>
      <Disclaimer text={DISCLAIMER} />
    </Screen>
  );
}
