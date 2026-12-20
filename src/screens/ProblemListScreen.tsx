import React, { useLayoutEffect } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ProblemCard } from '../components/cards';
import { EmptyState, Screen, SectionHeader } from '../components/ui';
import { getCategories, getCategory, getProblemsForMotorcycle } from '../services/dataService';
import { RootStackParamList } from '../types';

export default function ProblemListScreen({ navigation, route }: NativeStackScreenProps<RootStackParamList, 'ProblemList'>) {
  const { motorcycleId, categoryId } = route.params;
  useLayoutEffect(() => { navigation.setOptions({ title: categoryId ? getCategory(categoryId)?.name ?? 'Problems' : 'All problems' }); }, [navigation, categoryId]);
  const problems = getProblemsForMotorcycle(motorcycleId, categoryId);
  if (!problems.length) return <Screen><EmptyState title="No problems found" message="Nothing matches this selection." /></Screen>;
  const open = (id: string) => navigation.navigate('ProblemDetails', { problemId: id, motorcycleId });
  if (categoryId) return <Screen>{problems.map((p) => <ProblemCard key={p.id} problem={p} onPress={() => open(p.id)} />)}</Screen>;
  return (
    <Screen>
      {getCategories().map((c) => {
        const list = problems.filter((p) => p.categoryId === c.id);
        if (!list.length) return null;
        return (
          <React.Fragment key={c.id}>
            <SectionHeader title={c.name} />
            {list.map((p) => <ProblemCard key={p.id} problem={p} onPress={() => open(p.id)} />)}
          </React.Fragment>
        );
      })}
    </Screen>
  );
}
