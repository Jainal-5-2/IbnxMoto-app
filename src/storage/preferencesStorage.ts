import AsyncStorage from '@react-native-async-storage/async-storage';
import { FavoriteItem } from '../types';

const RECENT_KEY = 'ibnxmoto:recent:v1';
const MAX_RECENT = 8;

export async function loadRecent(): Promise<FavoriteItem[]> {
  try {
    const raw = await AsyncStorage.getItem(RECENT_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function pushRecent(item: FavoriteItem): Promise<void> {
  try {
    const current = await loadRecent();
    const next = [item, ...current.filter((c) => !(c.type === item.type && c.id === item.id))].slice(0, MAX_RECENT);
    await AsyncStorage.setItem(RECENT_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
}

export async function clearRecent(): Promise<void> {
  try { await AsyncStorage.removeItem(RECENT_KEY); } catch { /* ignore */ }
}
