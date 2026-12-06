import { StyleSheet } from 'react-native';

import { colors, fonts, spacing } from '@/theme';

export const styles = StyleSheet.create({
  hero: {
    marginBottom: spacing.lg,
    gap: 2,
  },
  name: {
    fontFamily: fonts.roboto,
    color: colors.sky,
    fontSize: 16,
    lineHeight: 22,
  },
  clock: {
    fontFamily: fonts.poppins,
    fontSize: 48,
    lineHeight: 54,
    color: colors.ink,
  },
});
