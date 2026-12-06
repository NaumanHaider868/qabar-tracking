import { StyleSheet } from 'react-native';

import { colors, fonts, spacing } from '@/theme';

export const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  solid: {
    backgroundColor: colors.sky,
  },
  quiet: {
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.sky,
  },
  pressed: {
    opacity: 0.72,
  },
  disabled: {
    opacity: 0.45,
  },
  solidLabel: {
    fontFamily: fonts.roboto,
    color: colors.surface,
    fontSize: 16,
    lineHeight: 22,
  },
  quietLabel: {
    fontFamily: fonts.roboto,
    color: colors.sky,
    fontSize: 16,
    lineHeight: 22,
  },
});
