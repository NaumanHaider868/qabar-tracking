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
    paddingVertical: 14,
    marginBottom: 10,
    ...cardShadow,
  },
  active: {
    backgroundColor: colors.skySoft,
  },
  mark: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: colors.sky,
    alignItems: 'center',
    justifyContent: 'center',
  },
  markOn: {
    backgroundColor: colors.sky,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.sky,
  },
  name: {
    fontFamily: fonts.roboto,
    flex: 1,
    fontSize: 16,
    lineHeight: 22,
    color: colors.ink,
  },
  time: {
    fontFamily: fonts.poppins,
    fontSize: 16,
    lineHeight: 22,
    color: colors.ink,
  },
  passed: {
    color: colors.inkSoft,
  },
});
