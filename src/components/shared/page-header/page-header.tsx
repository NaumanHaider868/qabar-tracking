import type { ReactNode } from 'react';
import { Text, View } from 'react-native';

import { AppText } from '../app-text';
import { styles } from './page-header.styles';

type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
};

export function PageHeader({ eyebrow, title, subtitle, action }: PageHeaderProps) {
  return (
    <View style={styles.header}>
      <View style={styles.titleRow}>
        <View style={styles.copy}>
          {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
          <AppText variant="display">{title}</AppText>
        </View>
        {action}
      </View>
      {subtitle ? <AppText variant="meta">{subtitle}</AppText> : null}
    </View>
  );
}
