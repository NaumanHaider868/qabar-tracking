import { Pressable, Text, View } from 'react-native';

import { styles } from './section-heading.styles';

type SectionHeadingProps = {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function SectionHeading({ title, actionLabel, onAction }: SectionHeadingProps) {
  return (
    <View style={styles.row}>
      <Text style={styles.title}>{title}</Text>
      {actionLabel && onAction ? (
        <Pressable accessibilityRole="button" onPress={onAction}>
          <Text style={styles.action}>{actionLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}
