import { StyleSheet } from "react-native";

import { colors, spacing } from "@/theme";

export const styles = StyleSheet.create({
  field: {
    gap: spacing.sm,
  },
  label: {
    fontSize: 14,
    lineHeight: 18,
    color: colors.inkSoft,
  },
  inputWrap: {
    position: "relative",
  },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 16,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    fontSize: 16,
    lineHeight: 22,
    color: colors.ink,
  },
  inputWithAction: {
    paddingRight: 82,
  },
  rightAction: {
    position: "absolute",
    right: spacing.sm,
    top: 0,
    bottom: 0,
    justifyContent: "center",
  },
  multiline: {
    minHeight: 96,
    textAlignVertical: "top",
  },
  error: {
    color: "#A03A3A",
    fontSize: 13,
    lineHeight: 18,
  },
});
