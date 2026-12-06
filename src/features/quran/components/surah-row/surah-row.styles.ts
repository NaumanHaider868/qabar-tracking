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
  badge: {
    minWidth: 36,
    height: 36,
    paddingHorizontal: spacing.sm,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: colors.sky,
    alignItems: 'center',
    justifyContent: 'center',
  },
  number: {
    fontFamily: fonts.roboto,
    color: colors.sky,
    fontSize: 13,
    lineHeight: 16,
  },
  copy: {
    flex: 1,
    gap: 2,
  },
  arabic: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.inkSoft,
  },
});
