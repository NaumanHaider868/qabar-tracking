import { StyleSheet } from 'react-native';

import { colors, fonts, spacing } from '@/theme';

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
    fontFamily: fonts.roboto,
    fontSize: 14,
    lineHeight: 18,
    color: colors.inkSoft,
  },
  form: {
    gap: spacing.lg,
  },
  label: {
    fontFamily: fonts.roboto,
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
    fontFamily: fonts.roboto,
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
    fontFamily: fonts.roboto,
    fontSize: 16,
    lineHeight: 22,
    color: colors.ink,
  },
  dateHint: {
    fontFamily: fonts.roboto,
    fontSize: 16,
    lineHeight: 22,
    color: colors.hint,
  },
  dateDone: {
    fontFamily: fonts.roboto,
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
    fontFamily: fonts.roboto,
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
    fontFamily: fonts.roboto,
    fontSize: 16,
    lineHeight: 22,
    color: colors.ink,
    fontWeight: '600',
  },
  moreHint: {
    fontFamily: fonts.roboto,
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
