import { StyleSheet } from 'react-native';

import { colors, fonts, spacing } from '@/theme';

export const styles = StyleSheet.create({
  field: {
    gap: spacing.sm,
  },
  label: {
    fontFamily: fonts.roboto,
    fontSize: 14,
    lineHeight: 18,
    color: colors.inkSoft,
  },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 16,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    fontFamily: fonts.roboto,
    fontSize: 16,
    lineHeight: 22,
    color: colors.ink,
  },
  multiline: {
    minHeight: 96,
    textAlignVertical: 'top',
  },
});
