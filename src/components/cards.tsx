import React from 'react';
import { Text, View } from 'react-native';
import { Badge, Card, Row, Tone } from './ui';
import { Icon } from './Icon';
import { colors, spacing, type } from '../theme';
import { Brand, Difficulty, Mechanic, Motorcycle, Problem, ReviewStatus } from '../types';
import { getBrand, getCategory } from '../services/dataService';

const diffTone: Record<Difficulty, Tone> = { beginner: 'success', intermediate: 'warning', advanced: 'danger' };
const diffLabel: Record<Difficulty, string> = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };

export function DifficultyBadge({ difficulty }: { difficulty: Difficulty }) {
  return <Badge label={diffLabel[difficulty]} tone={diffTone[difficulty]} icon="wrench" />;
}

export function ReviewBadge({ status }: { status: ReviewStatus }) {
  if (status === 'draft') return <Badge label="Draft - not yet reviewed" tone="warning" icon="warning" />;
  return <Badge label={status === 'published' ? 'Published' : 'Source-checked'} tone="success" icon="check" />;
}

export function BrandCard({ brand, onPress }: { brand: Brand; onPress: () => void }) {
  return (
    <Card onPress={onPress} accessibilityLabel={`Brand ${brand.name}`}>
      <Row>
        <Icon name="bike" size={22} color={colors.primaryDark} />
        <Text style={[type.cardTitle, { flex: 1 }]}>{brand.name}</Text>
        <Icon name="chevron" color={colors.textSecondary} />
      </Row>
      {brand.description ? <Text style={[type.caption, { marginTop: spacing.xs }]}>{brand.description}</Text> : null}
    </Card>
  );
}

export function MotorcycleCard({ motorcycle, onPress }: { motorcycle: Motorcycle; onPress: () => void }) {
  const brand = getBrand(motorcycle.brandId)?.name ?? '';
  const meta = motorcycle.isGeneral
    ? 'General guidance'
    : [motorcycle.category, motorcycle.displacementCc ? `${motorcycle.displacementCc} cc` : null].filter(Boolean).join(' \u00B7 ');
  return (
    <Card onPress={onPress} accessibilityLabel={`${brand} ${motorcycle.name}`}>
      <Row>
        <View style={{ flex: 1 }}>
          <Text style={type.cardTitle}>{brand} {motorcycle.name}</Text>
          {motorcycle.variant ? <Text style={type.caption}>{motorcycle.variant}</Text> : null}
          <Text style={[type.caption, { marginTop: 2 }]}>{meta}</Text>
        </View>
        <Icon name="chevron" color={colors.textSecondary} />
      </Row>
    </Card>
  );
}

export function ProblemCard({ problem, onPress }: { problem: Problem; onPress: () => void }) {
  return (
    <Card onPress={onPress} accessibilityLabel={problem.title}>
      <Row style={{ alignItems: 'flex-start' }}>
        <View style={{ flex: 1 }}>
          <Text style={type.cardTitle}>{problem.title}</Text>
          <Text style={[type.caption, { marginTop: 2 }]} numberOfLines={2}>{problem.symptoms.join(' \u00B7 ')}</Text>
          <Row style={{ marginTop: spacing.sm, flexWrap: 'wrap' }}>
            <Badge label={getCategory(problem.categoryId)?.name ?? ''} tone="neutral" />
            <DifficultyBadge difficulty={problem.difficulty} />
            {problem.reviewStatus === 'draft' ? <ReviewBadge status="draft" /> : null}
          </Row>
        </View>
        <Icon name="chevron" color={colors.textSecondary} />
      </Row>
    </Card>
  );
}

export function MechanicCard({ mechanic, onPress }: { mechanic: Mechanic; onPress: () => void }) {
  return (
    <Card onPress={onPress} accessibilityLabel={mechanic.name}>
      <Row>
        <View style={{ flex: 1 }}>
          <Text style={type.cardTitle}>{mechanic.name}</Text>
          {mechanic.area || mechanic.address ? <Text style={type.caption}>{mechanic.area ?? mechanic.address}</Text> : null}
          {mechanic.services?.length ? <Text style={[type.caption, { marginTop: 2 }]}>{mechanic.services.join(' \u00B7 ')}</Text> : null}
          {mechanic.lastVerified ? <Text style={[type.caption, { marginTop: 2 }]}>Last verified: {mechanic.lastVerified}</Text> : null}
        </View>
        <Icon name="chevron" color={colors.textSecondary} />
      </Row>
    </Card>
  );
}
