import { StyleSheet } from 'react-native';

import { cardShadow, colors, spacing } from '@/theme';

export const styles = StyleSheet.create({
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  topCopy: {
    flex: 1,
    gap: 2,
  },
  place: {
    backgroundColor: colors.surface,
    borderRadius: 22,
    padding: spacing.lg,
    gap: 4,
    ...cardShadow,
  },
  block: {
    marginTop: spacing.xl,
    gap: spacing.sm,
  },
  note: {
    backgroundColor: colors.surface,
    borderRadius: 22,
    padding: spacing.lg,
    ...cardShadow,
  },
  memory: {
    backgroundColor: colors.surface,
    borderRadius: 18,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: 4,
    ...cardShadow,
  },
  actions: {
    marginTop: spacing.xl,
    gap: spacing.sm,
  },
});
