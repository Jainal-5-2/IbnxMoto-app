import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';

export type Nav = NativeStackNavigationProp<RootStackParamList>;
/** Typed navigation hook usable from any screen, including the tab screens. */
export const useNav = () => useNavigation<Nav>();
