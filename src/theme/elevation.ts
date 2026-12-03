import { Platform, type ViewStyle } from 'react-native';

import { colors } from './colors';

export const cardShadow: ViewStyle = Platform.select({
  ios: {
    shadowColor: colors.skyDeep,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
  },
  default: {
    elevation: 2,
  },
}) ?? {};
