import React from 'react';
import { Image, ImageSourcePropType, StyleSheet, Text, View } from 'react-native';
import { Badge, Card, Row, Tone } from './ui';
import { Icon } from './Icon';
import { colors, radius, spacing, type } from '../theme';
import { Brand, Difficulty, ErrorCode, Mechanic, Motorcycle, Problem, ReviewStatus } from '../types';
import { getBrand, getCategory, MOTORCYCLE_IMAGES } from '../services/dataService';

const diffTone: Record<Difficulty, Tone> = { beginner: 'success', intermediate: 'warning', advanced: 'danger' };
const diffLabel: Record<Difficulty, string> = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };

// Add local brand banner images here when ready:
// Example: honda: require('../../assets/brands/honda.jpg'),
const BRAND_IMAGES: Record<string, ImageSourcePropType> = {
  honda: require('../../assets/honda.png'),
  yamaha: require('../../assets/yamaha.png'),
  suzuki: require('../../assets/suzuki.png'),
  kawasaki: require('../../assets/kawasaki.png'),
};

export function DifficultyBadge({ difficulty }: { difficulty: Difficulty }) {
  return <Badge label={diffLabel[difficulty]} tone={diffTone[difficulty]} icon="wrench" />;
}

export function ReviewBadge({ status }: { status: ReviewStatus }) {
  if (status === 'draft') return <Badge label="Draft - not yet reviewed" tone="warning" icon="warning" />;
  return <Badge label={status === 'published' ? 'Published' : 'Source-checked'} tone="success" icon="check" />;
}

export function BrandCard({ brand, onPress }: { brand: Brand; onPress: () => void }) {
  const bannerSource = BRAND_IMAGES[brand.id];

  return (
    <Card onPress={onPress} accessibilityLabel={`Brand ${brand.name}`}>
      <View style={styles.bannerContainer}>
        {bannerSource ? (
          <Image source={bannerSource} style={styles.bannerImage} resizeMode="cover" />
        ) : (
          <View style={styles.bannerPlaceholder}>
            <Icon name="bike" size={28} color={colors.primaryDark} />
            <Text style={[type.caption, styles.placeholderText]}>{brand.name} Banner</Text>
          </View>
        )}
      </View>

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
  const bannerSource = MOTORCYCLE_IMAGES[motorcycle.id];
  const meta = motorcycle.isGeneral
    ? 'General guidance'
    : [motorcycle.category, motorcycle.displacementCc ? `${motorcycle.displacementCc} cc` : null].filter(Boolean).join(' \u00B7 ');

  return (
    <Card onPress={onPress} accessibilityLabel={`${brand} ${motorcycle.name}`}>
      <View style={styles.bannerContainer}>
        {bannerSource ? (
          <Image source={bannerSource} style={styles.bannerImage} resizeMode="cover" />
        ) : (
          <View style={styles.bannerPlaceholder}>
            <Icon name="bike" size={28} color={colors.primaryDark} />
            <Text style={[type.caption, styles.placeholderText]}>
              {brand ? `${brand} ` : ''}{motorcycle.name}
            </Text>
          </View>
        )}
      </View>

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

export function ErrorCodeCard({ errorCode, onPress }: { errorCode: ErrorCode; onPress: () => void }) {
  return (
    <Card onPress={onPress} accessibilityLabel={`Error code ${errorCode.code}: ${errorCode.title}`}>
      <Row style={{ alignItems: 'flex-start' }}>
        <View style={{ flex: 1 }}>
          <Row style={{ flexWrap: 'wrap', marginBottom: spacing.xs }}>
            <Badge label={errorCode.code} tone="primary" icon="warning" />
            {errorCode.system ? <Badge label={errorCode.system} tone="neutral" /> : null}
          </Row>
          <Text style={type.cardTitle}>{errorCode.title}</Text>
          {errorCode.blinkPattern ? (
            <Text style={[type.caption, { marginTop: 2 }]}>Blink pattern: {errorCode.blinkPattern}</Text>
          ) : errorCode.symptoms.length ? (
            <Text style={[type.caption, { marginTop: 2 }]} numberOfLines={2}>
              {errorCode.symptoms.join(' \u00B7 ')}
            </Text>
          ) : null}
          <Row style={{ marginTop: spacing.sm, flexWrap: 'wrap' }}>
            <DifficultyBadge difficulty={errorCode.difficulty} />
            {errorCode.reviewStatus === 'draft' ? <ReviewBadge status="draft" /> : null}
          </Row>
        </View>
        <Icon name="chevron" color={colors.textSecondary} />
      </Row>
    </Card>
  );
}

const styles = StyleSheet.create({
  bannerContainer: {
    height: 112,
    borderRadius: radius.md,
    overflow: 'hidden',
    marginBottom: spacing.md,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
  },
  bannerImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  bannerPlaceholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    backgroundColor: colors.background,
  },
  placeholderText: {
    color: colors.textSecondary,
    fontWeight: '600',
  },
});