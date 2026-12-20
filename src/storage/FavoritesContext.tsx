import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { FavoriteItem, FavoriteType } from '../types';
import { loadFavorites, saveFavorites } from './favoritesStorage';

interface Ctx {
  favorites: FavoriteItem[];
  loaded: boolean;
  isFavorite: (type: FavoriteType, id: string) => boolean;
  toggle: (type: FavoriteType, id: string) => void;
}
const FavoritesContext = createContext<Ctx>({ favorites: [], loaded: false, isFavorite: () => false, toggle: () => {} });

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    loadFavorites().then((f) => { setFavorites(f); setLoaded(true); });
  }, []);

  const isFavorite = useCallback((type: FavoriteType, id: string) => favorites.some((f) => f.type === type && f.id === id), [favorites]);

  const toggle = useCallback((type: FavoriteType, id: string) => {
    setFavorites((prev) => {
      const exists = prev.some((f) => f.type === type && f.id === id);
      const next = exists ? prev.filter((f) => !(f.type === type && f.id === id)) : [{ type, id }, ...prev];
      saveFavorites(next);
      return next;
    });
  }, []);

  const value = useMemo(() => ({ favorites, loaded, isFavorite, toggle }), [favorites, loaded, isFavorite, toggle]);
  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export const useFavorites = () => useContext(FavoritesContext);
