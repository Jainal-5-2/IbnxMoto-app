import React from 'react';
import { Button } from './ui';
import { useFavorites } from '../storage/FavoritesContext';
import { FavoriteType } from '../types';

export function FavoriteButton({ type, id }: { type: FavoriteType; id: string }) {
  const { isFavorite, toggle } = useFavorites();
  const saved = isFavorite(type, id);
  return <Button variant="outline" icon="heart" label={saved ? 'Remove from favorites' : 'Save to favorites'} onPress={() => toggle(type, id)} />;
}
