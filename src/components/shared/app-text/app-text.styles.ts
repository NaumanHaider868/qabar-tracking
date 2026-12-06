import { StyleSheet } from 'react-native';

import { colors, fonts } from '@/theme';

export const styles = StyleSheet.create({
  display: {
    fontFamily: fonts.poppins,
    fontSize: 34,
    lineHeight: 40,
    color: colors.ink,
  },
  title: {
    fontFamily: fonts.poppins,
    fontSize: 22,
    lineHeight: 28,
    color: colors.ink,
  },
  name: {
    fontFamily: fonts.poppins,
    fontSize: 18,
    lineHeight: 24,
    color: colors.ink,
  },
  body: {
    fontFamily: fonts.roboto,
    fontSize: 16,
    lineHeight: 23,
    color: colors.ink,
  },
  meta: {
    fontFamily: fonts.roboto,
    fontSize: 14,
    lineHeight: 20,
    color: colors.inkSoft,
  },
  arabic: {
    fontSize: 28,
    lineHeight: 50,
    color: colors.ink,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
});
