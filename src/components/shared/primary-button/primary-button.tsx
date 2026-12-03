import { Pressable, Text } from 'react-native';

import { styles } from './primary-button.styles';

type PrimaryButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  tone?: 'solid' | 'quiet';
};

export function PrimaryButton({ label, onPress, disabled = false, tone = 'solid' }: PrimaryButtonProps) {
  const quiet = tone === 'quiet';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        quiet ? styles.quiet : styles.solid,
        pressed && !disabled && styles.pressed,
        disabled && styles.disabled,
      ]}>
      <Text style={quiet ? styles.quietLabel : styles.solidLabel}>{label}</Text>
    </Pressable>
  );
}
