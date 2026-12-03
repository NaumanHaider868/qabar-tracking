import { Pressable } from 'react-native';

import { colors } from '@/theme';

import { AppIcon } from '../app-icon';
import { styles } from './round-button.styles';

type RoundButtonProps = {
  icon: 'bell' | 'back' | 'next' | 'add';
  onPress: () => void;
  accessibilityLabel: string;
  tintColor?: string;
};

export function RoundButton({ icon, onPress, accessibilityLabel, tintColor = colors.ink }: RoundButtonProps) {
  return (
    <Pressable
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
      <AppIcon name={icon} size={20} tintColor={tintColor} />
    </Pressable>
  );
}
