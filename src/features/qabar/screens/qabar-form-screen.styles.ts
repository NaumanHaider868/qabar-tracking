import { StyleSheet } from 'react-native';

import { colors, spacing } from '@/theme';

export const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: colors.canvas,
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.sm,
  },
  topCopy: {
    flex: 1,
    gap: 2,
  },
  eyebrow: {
    fontSize: 14,
    lineHeight: 18,
    color: colors.inkSoft,
  },
  form: {
    gap: spacing.lg,
  },
  label: {
    fontSize: 14,
    lineHeight: 18,
    color: colors.inkSoft,
    marginBottom: spacing.sm,
  },
  choices: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  choice: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
  },
  choiceOn: {
    backgroundColor: colors.sky,
    borderColor: colors.sky,
  },
  choiceLabel: {
    fontSize: 15,
    lineHeight: 20,
    color: colors.ink,
  },
  choiceLabelOn: {
    color: colors.onSky,
  },
  dateButton: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: spacing.lg,
    paddingVertical: 14,
  },
  dateValue: {
    fontSize: 16,
    lineHeight: 22,
    color: colors.ink,
  },
  dateHint: {
    fontSize: 16,
    lineHeight: 22,
    color: colors.hint,
  },
  dateDone: {
    marginTop: spacing.sm,
    fontSize: 15,
    lineHeight: 20,
    color: colors.sky,
    fontWeight: '600',
  },
  location: {
    backgroundColor: colors.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: 4,
  },
  locationOn: {
    backgroundColor: colors.skySoft,
    borderColor: colors.sky,
  },
  locationTitle: {
    fontSize: 16,
    lineHeight: 22,
    color: colors.ink,
    fontWeight: '600',
  },
  more: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: spacing.lg,
    paddingVertical: 14,
  },
  moreTitle: {
    fontSize: 16,
    lineHeight: 22,
    color: colors.ink,
    fontWeight: '600',
  },
  moreHint: {
    fontSize: 14,
    lineHeight: 18,
    color: colors.sky,
  },
  trio: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  trioItem: {
    flex: 1,
  },
  error: {
    color: colors.skyDeep,
  },
});
