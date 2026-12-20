import AsyncStorage from '@react-native-async-storage/async-storage';
import { FavoriteItem } from '../types';

const KEY = 'ibnxmoto:favorites:v1';

export async function loadFavorites(): Promise<FavoriteItem[]> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function saveFavorites(items: FavoriteItem[]): Promise<void> {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(items));
  } catch {
    // Storage failure should never crash the app.
  }
}
