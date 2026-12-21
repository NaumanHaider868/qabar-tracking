import { Link, type Href } from "expo-router";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, Text, View } from "react-native";

import { AppText, PrimaryButton, Screen, TextField } from "@/components/shared";
import { authErrorMessage, isValidEmail } from "@/features/auth/auth-errors";
import { supabase } from "@/lib/supabase";
import { colors, spacing } from "@/theme";

export function ForgotPasswordScreen() {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  async function submit() {
    const cleanEmail = email.trim();
    setNotice(null);
    setFormError(null);
    if (!cleanEmail) {
      setEmailError("Email is required.");
      return;
    }
    if (!isValidEmail(cleanEmail)) {
      setEmailError("Enter a valid email address.");
      return;
    }

    setSending(true);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(cleanEmail, {
        redirectTo: "qabar://reset-password",
      });
      if (error) throw error;
      setNotice(
        "If an account exists for this email, reset instructions have been sent. Check your email.",
      );
    } catch (caught) {
      setFormError(authErrorMessage(caught));
    } finally {
      setSending(false);
    }
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={{ flex: 1 }}
    >
      <Screen topInset>
        <AppText variant="title">Reset password</AppText>
        <AppText variant="meta">
          Enter your email and we’ll send reset instructions.
        </AppText>
        <View style={{ gap: spacing.lg, marginTop: spacing.lg }}>
          <TextField
            autoCapitalize="none"
            autoComplete="email"
            editable={!sending}
            error={emailError}
            keyboardType="email-address"
            label="Email"
            onChangeText={(value) => {
              setEmail(value);
              setEmailError(null);
              setFormError(null);
            }}
            onSubmitEditing={() => void submit()}
            returnKeyType="send"
            textContentType="emailAddress"
            value={email}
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
            disabled={sending}
            label={sending ? "Sending…" : "Send reset link"}
            onPress={() => void submit()}
          />
          <Link
            href={"/sign-in" as Href}
            style={{ color: colors.sky, fontSize: 16, textAlign: "center" }}
          >
            Back to sign in
          </Link>
        </View>
      </Screen>
    </KeyboardAvoidingView>
  );
}
