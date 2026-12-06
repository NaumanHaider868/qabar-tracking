import { StyleSheet } from 'react-native';

import { colors, fonts, spacing } from '@/theme';

export const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: spacing.md,
    marginBottom: spacing.sm,
  },
  title: {
    fontFamily: fonts.poppins,
    fontSize: 22,
    lineHeight: 28,
    color: colors.ink,
  },
  action: {
    fontFamily: fonts.roboto,
    fontSize: 15,
    lineHeight: 20,
    color: colors.sky,
  },
});
