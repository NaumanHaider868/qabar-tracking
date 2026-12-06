import { StyleSheet } from 'react-native';

import { cardShadow, colors, fonts, spacing } from '@/theme';

export const styles = StyleSheet.create({
  panel: {
    backgroundColor: colors.surface,
    borderRadius: 22,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
    gap: spacing.md,
    ...cardShadow,
  },
  summary: {
    fontFamily: fonts.poppins,
    fontSize: 26,
    lineHeight: 32,
    color: colors.ink,
  },
  step: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: spacing.md,
  },
  rail: {
    width: 16,
    alignItems: 'center',
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: colors.sky,
    backgroundColor: colors.surface,
    marginTop: 5,
  },
  dotFilled: {
    backgroundColor: colors.sky,
  },
  stem: {
    width: 1,
    flex: 1,
    backgroundColor: colors.line,
    marginTop: 4,
  },
  copy: {
    flex: 1,
    paddingBottom: spacing.md,
    gap: 2,
  },
  stepTitle: {
    fontFamily: fonts.roboto,
    fontSize: 16,
    lineHeight: 22,
    color: colors.ink,
  },
  error: {
    color: colors.skyDeep,
  },
});
