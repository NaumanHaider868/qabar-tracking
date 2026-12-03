import { StyleSheet } from 'react-native';

import { cardShadow, colors } from '@/theme';

export const styles = StyleSheet.create({
  button: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    overflow: 'hidden',
    ...cardShadow,
  },
  pressed: {
    opacity: 0.7,
  },
});
