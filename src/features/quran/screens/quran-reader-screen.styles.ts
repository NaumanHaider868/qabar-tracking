import { StyleSheet } from 'react-native';

import { colors, fonts, spacing } from '@/theme';

export const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.canvas,
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.sm,
  },
  topCopy: {
    flex: 1,
    alignItems: 'center',
    marginRight: 44,
  },
  meaning: {
    textAlign: 'center',
  },
  scroll: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
  },
  ayah: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: spacing.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm,
    borderRadius: 16,
    marginBottom: spacing.xs,
  },
  ayahOn: {
    backgroundColor: colors.skySoft,
  },
  arabic: {
    flex: 1,
    fontSize: 26,
    lineHeight: 46,
    color: colors.ink,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  badge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: colors.sky,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeOn: {
    backgroundColor: colors.sky,
  },
  badgeText: {
    fontFamily: fonts.roboto,
    color: colors.sky,
    fontSize: 12,
    lineHeight: 14,
  },
  badgeTextOn: {
    color: colors.onSky,
  },
  player: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    backgroundColor: colors.sky,
    borderRadius: 999,
    paddingLeft: 6,
    paddingRight: spacing.md,
    paddingVertical: 6,
  },
  play: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.skySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playerCopy: {
    flex: 1,
    gap: 1,
  },
  playerTitle: {
    fontFamily: fonts.roboto,
    color: colors.onSky,
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '600',
  },
  playerMeta: {
    fontFamily: fonts.roboto,
    color: colors.onSkyMuted,
    fontSize: 12,
    lineHeight: 16,
  },
  translation: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.sm,
    fontFamily: fonts.poppins,
    fontSize: 15,
    lineHeight: 22,
    color: colors.inkSoft,
    textAlign: 'center',
  },
});
