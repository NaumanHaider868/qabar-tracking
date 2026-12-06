import { StyleSheet } from 'react-native';

import { cardShadow, colors, fonts, spacing } from '@/theme';

export const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: 18,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    marginBottom: 10,
    ...cardShadow,
  },
  pressed: {
    opacity: 0.72,
  },
  main: {
    flex: 1,
    gap: 2,
  },
  plot: {
    fontFamily: fonts.roboto,
    color: colors.sky,
    fontSize: 16,
    lineHeight: 22,
  },
});
