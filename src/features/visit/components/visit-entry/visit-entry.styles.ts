import { StyleSheet } from 'react-native';

import { cardShadow, colors, spacing } from '@/theme';

export const styles = StyleSheet.create({
  row: {
    backgroundColor: colors.surface,
    borderRadius: 18,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    marginBottom: 10,
    gap: 3,
    ...cardShadow,
  },
  pressed: {
    opacity: 0.72,
  },
});
