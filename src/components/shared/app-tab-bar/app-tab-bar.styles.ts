import { StyleSheet } from 'react-native';

import { colors, fonts } from '@/theme';

export const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.line,
    paddingTop: 8,
  },
  item: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  iconWrap: {
    width: 48,
    height: 32,
    borderRadius: 16,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapOn: {
    backgroundColor: colors.skySoft,
  },
  label: {
    fontFamily: fonts.roboto,
    fontSize: 11,
    lineHeight: 14,
    color: colors.inkSoft,
  },
  labelOn: {
    color: colors.sky,
  },
});
