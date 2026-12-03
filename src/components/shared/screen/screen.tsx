import type { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';

import { useScreenInsets } from '@/hooks/use-screen-insets';
import { spacing } from '@/theme';

import { styles } from './screen.styles';

type ScreenProps = {
  children: ReactNode;
  topInset?: boolean;
  /**
   * Keep the page above the phone's navigation bar.
   * On for every full-screen route. Tab screens pass false because the tab bar already clears it.
   */
  bottomInset?: boolean;
  header?: ReactNode;
};

export function Screen({ children, topInset = false, bottomInset = true, header }: ScreenProps) {
  const insets = useScreenInsets();

  return (
    <View
      style={[
        styles.root,
        topInset ? { paddingTop: insets.top } : null,
        bottomInset ? { paddingBottom: insets.bottom } : null,
      ]}>
      {header ? <View style={styles.header}>{header}</View> : null}
      <ScrollView
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: header ? spacing.sm : spacing.lg,
            paddingBottom: spacing.xxl,
          },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        {children}
      </ScrollView>
    </View>
  );
}
