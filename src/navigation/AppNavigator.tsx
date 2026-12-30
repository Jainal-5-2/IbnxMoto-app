import React from 'react';
import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Icon } from '../components/Icon';
import { colors } from '../theme';
import { RootStackParamList, TabParamList } from '../types';
import HomeScreen from '../screens/HomeScreen';
import DiagnosisStartScreen from '../screens/DiagnosisStartScreen';
import SearchScreen from '../screens/SearchScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import BrandListScreen from '../screens/BrandListScreen';
import MotorcycleListScreen from '../screens/MotorcycleListScreen';
import MotorcycleDetailsScreen from '../screens/MotorcycleDetailsScreen';
import ProblemCategoryScreen from '../screens/ProblemCategoryScreen';
import ProblemListScreen from '../screens/ProblemListScreen';
import ProblemDetailsScreen from '../screens/ProblemDetailsScreen';
import DiagnosisQuestionScreen from '../screens/DiagnosisQuestionScreen';
import DiagnosisResultsScreen from '../screens/DiagnosisResultsScreen';
import MaintenanceListScreen from '../screens/MaintenanceListScreen';
import MaintenanceDetailsScreen from '../screens/MaintenanceDetailsScreen';
import MechanicDirectoryScreen from '../screens/MechanicDirectoryScreen';
import MechanicDetailsScreen from '../screens/MechanicDetailsScreen';
import SettingsScreen from '../screens/SettingsScreen';
import ErrorCodeListScreen from '../screens/ErrorCodeListScreen';
import ErrorCodeDetailsScreen from '../screens/ErrorCodeDetailsScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

const navTheme = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: colors.background, card: colors.surface, text: colors.text, border: colors.border, primary: colors.primaryDark },
};

function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: colors.primaryDark, tabBarInactiveTintColor: colors.textSecondary,
        headerTitleStyle: { color: colors.text, fontWeight: '700' }, tabBarLabelStyle: { fontSize: 12 },
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'IbnxMoto', tabBarLabel: 'Home', tabBarIcon: ({ color, size }) => <Icon name="home" color={color} size={size} /> }} />
      <Tab.Screen name="Diagnose" component={DiagnosisStartScreen} options={{ tabBarIcon: ({ color, size }) => <Icon name="diagnose" color={color} size={size} /> }} />
      <Tab.Screen name="Search" component={SearchScreen} options={{ tabBarIcon: ({ color, size }) => <Icon name="search" color={color} size={size} /> }} />
      <Tab.Screen name="Favorites" component={FavoritesScreen} options={{ tabBarIcon: ({ color, size }) => <Icon name="heart" color={color} size={size} /> }} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator screenOptions={{ headerTitleStyle: { color: colors.text, fontWeight: '700' }, headerTintColor: colors.primaryDark }}>
        <Stack.Screen name="Tabs" component={Tabs} options={{ headerShown: false }} />
        <Stack.Screen name="BrandList" component={BrandListScreen} options={{ title: 'Brands' }} />
        <Stack.Screen name="MotorcycleList" component={MotorcycleListScreen} options={{ title: 'Models' }} />
        <Stack.Screen name="MotorcycleDetails" component={MotorcycleDetailsScreen} options={{ title: 'Motorcycle' }} />
        <Stack.Screen name="ProblemCategory" component={ProblemCategoryScreen} options={{ title: 'Problem categories' }} />
        <Stack.Screen name="ProblemList" component={ProblemListScreen} options={{ title: 'Problems' }} />
        <Stack.Screen name="ProblemDetails" component={ProblemDetailsScreen} options={{ title: 'Problem details' }} />
        <Stack.Screen name="DiagnosisQuestion" component={DiagnosisQuestionScreen} options={{ title: 'Diagnosis' }} />
        <Stack.Screen name="DiagnosisResults" component={DiagnosisResultsScreen} options={{ title: 'Result' }} />
        <Stack.Screen name="MaintenanceList" component={MaintenanceListScreen} options={{ title: 'Maintenance guide' }} />
        <Stack.Screen name="MaintenanceDetails" component={MaintenanceDetailsScreen} options={{ title: 'Maintenance' }} />
        <Stack.Screen name="MechanicDirectory" component={MechanicDirectoryScreen} options={{ title: 'Contact a mechanic' }} />
        <Stack.Screen name="MechanicDetails" component={MechanicDetailsScreen} options={{ title: 'Mechanic' }} />
        <Stack.Screen name="Settings" component={SettingsScreen} options={{ title: 'About' }}
        />
        <Stack.Screen name="ErrorCodeList" component={ErrorCodeListScreen} options={{ title: 'Error codes' }} />
        <Stack.Screen name="ErrorCodeDetails" component={ErrorCodeDetailsScreen} options={{ title: 'Error code details' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
