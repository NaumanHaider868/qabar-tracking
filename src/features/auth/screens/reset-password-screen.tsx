import { router, type Href } from "expo-router";
import { useState } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    Text,
    View,
} from "react-native";

import { AppText, PrimaryButton, Screen, TextField } from "@/components/shared";
import { authErrorMessage } from "@/features/auth/auth-errors";
import { supabase } from "@/lib/supabase";
import { colors, spacing } from "@/theme";

export function ResetPasswordScreen() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string | null>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function submit() {
    const nextErrors = {
      password: !password
        ? "Password is required."
        : password.length < 6
          ? "Password must be at least 6 characters."
          : null,
      confirmPassword: !confirmPassword
        ? "Confirm your password."
        : confirmPassword !== password
          ? "Passwords do not match."
          : null,
    };
    setErrors(nextErrors);
    setFormError(null);
    setNotice(null);
    if (Object.values(nextErrors).some(Boolean)) return;

    setSaving(true);
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      setNotice("Password updated successfully.");
      await supabase.auth.signOut();
      router.replace("/sign-in" as Href);
    } catch (caught) {
      setFormError(authErrorMessage(caught));
    } finally {
      setSaving(false);
    }
  }

  const passwordAction = (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={showPassword ? "Hide passwords" : "Show passwords"}
      disabled={saving}
      onPress={() => setShowPassword((value) => !value)}
    >
      <Text style={{ color: colors.sky, fontWeight: "600" }}>
        {showPassword ? "Hide" : "Show"}
      </Text>
    </Pressable>
  );

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={{ flex: 1 }}
    >
      <Screen topInset>
        <AppText variant="title">Choose a new password</AppText>
        <View style={{ gap: spacing.lg, marginTop: spacing.lg }}>
          <TextField
            autoCapitalize="none"
            autoComplete="new-password"
            editable={!saving}
            error={errors.password}
            label="New password"
            onChangeText={(value) => {
              setPassword(value);
              setErrors((current) => ({ ...current, password: null }));
            }}
            placeholder="At least 6 characters"
            rightAction={passwordAction}
            secureTextEntry={!showPassword}
            textContentType="newPassword"
            value={password}
          />
          <TextField
            autoCapitalize="none"
            autoComplete="new-password"
            editable={!saving}
            error={errors.confirmPassword}
            label="Confirm password"
            onChangeText={(value) => {
              setConfirmPassword(value);
              setErrors((current) => ({ ...current, confirmPassword: null }));
            }}
            onSubmitEditing={() => void submit()}
            placeholder="Repeat password"
            rightAction={passwordAction}
            returnKeyType="done"
            secureTextEntry={!showPassword}
            textContentType="newPassword"
            value={confirmPassword}
          />
          {formError ? (
            <Text accessibilityLiveRegion="polite" style={{ color: "#A03A3A" }}>
              {formError}
            </Text>
          ) : null}
          {notice ? (
            <Text
              accessibilityLiveRegion="polite"
              style={{ color: colors.skyDeep }}
            >
              {notice}
            </Text>
          ) : null}
          <PrimaryButton
            disabled={saving}
            label={saving ? "Updating…" : "Update password"}
            onPress={() => void submit()}
          />
        </View>
      </Screen>
    </KeyboardAvoidingView>
  );
}
