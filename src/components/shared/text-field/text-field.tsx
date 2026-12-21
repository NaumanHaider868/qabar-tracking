import type { ReactNode } from "react";
import {
    Text,
    TextInput,
    View,
    type KeyboardTypeOptions,
    type ReturnKeyTypeOptions,
    type TextInputProps,
} from "react-native";

import { colors } from "@/theme";

import { styles } from "./text-field.styles";

type TextFieldProps = {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
  multiline?: boolean;
  keyboardType?: KeyboardTypeOptions;
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
  secureTextEntry?: boolean;
  error?: string | null;
  rightAction?: ReactNode;
  textContentType?: TextInputProps["textContentType"];
  autoComplete?: TextInputProps["autoComplete"];
  returnKeyType?: ReturnKeyTypeOptions;
  onSubmitEditing?: TextInputProps["onSubmitEditing"];
  editable?: boolean;
};

export function TextField({
  label,
  value,
  onChangeText,
  placeholder,
  multiline = false,
  keyboardType = "default",
  autoCapitalize = "sentences",
  secureTextEntry = false,
  error,
  rightAction,
  textContentType,
  autoComplete,
  returnKeyType,
  onSubmitEditing,
  editable = true,
}: TextFieldProps) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputWrap}>
        <TextInput
          accessibilityLabel={label}
          accessibilityState={{ disabled: !editable }}
          autoCapitalize={autoCapitalize}
          autoComplete={autoComplete}
          editable={editable}
          keyboardType={keyboardType}
          multiline={multiline}
          onChangeText={onChangeText}
          onSubmitEditing={onSubmitEditing}
          placeholder={placeholder}
          placeholderTextColor={colors.hint}
          returnKeyType={returnKeyType}
          secureTextEntry={secureTextEntry}
          selectionColor={colors.sky}
          style={[
            styles.input,
            rightAction ? styles.inputWithAction : null,
            multiline && styles.multiline,
          ]}
          textContentType={textContentType}
          value={value}
        />
        {rightAction ? (
          <View style={styles.rightAction}>{rightAction}</View>
        ) : null}
      </View>
      {error ? (
        <Text accessibilityLiveRegion="polite" style={styles.error}>
          {error}
        </Text>
      ) : null}
    </View>
  );
}
