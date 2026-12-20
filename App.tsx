import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';
import { FavoritesProvider } from './src/storage/FavoritesContext';
import { checkDataReferences } from './src/services/dataService';

if (__DEV__) {
  const issues = checkDataReferences();
  if (issues.length) console.warn('IbnxMoto data problems:\n' + issues.join('\n'));
}

export default function App() {
  return (
    <SafeAreaProvider>
      <FavoritesProvider>
        <StatusBar style="dark" />
        <AppNavigator />
      </FavoritesProvider>
    </SafeAreaProvider>
  );
}
