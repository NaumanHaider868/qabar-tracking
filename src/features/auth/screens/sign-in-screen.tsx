import { Link, Redirect, router, type Href } from "expo-router";
import { useState } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    Text,
    View,
} from "react-native";

import { AppText, PrimaryButton, Screen, TextField } from "@/components/shared";
import { authErrorMessage, isValidEmail } from "@/features/auth/auth-errors";
import { supabase } from "@/lib/supabase";
import { useSession } from "@/state";
import { colors, spacing } from "@/theme";

export function SignInScreen() {
  const { ready, session } = useSession();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  if (ready && session) {
    return <Redirect href={"/" as Href} />;
  }

  async function submit() {
    if (saving) return;
    const cleanEmail = email.trim();
    setEmailError(
      !cleanEmail
        ? "Email is required."
        : !isValidEmail(cleanEmail)
          ? "Enter a valid email address."
          : null,
    );
    setPasswordError(!password ? "Password is required." : null);
    setFormError(null);
    if (!cleanEmail || !isValidEmail(cleanEmail) || !password) return;

    setSaving(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password,
      });
      if (error) throw error;
      router.replace("/" as Href);
    } catch (caught) {
      setFormError(authErrorMessage(caught));
    } finally {
      setSaving(false);
    }
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={{ flex: 1 }}
    >
      <Screen topInset>
        <AppText variant="title">Welcome back</AppText>
        <AppText variant="meta">Sign in to continue</AppText>
        <View style={{ gap: spacing.lg, marginTop: spacing.lg }}>
          <TextField
            autoCapitalize="none"
            autoComplete="email"
            editable={!saving}
            error={emailError}
            keyboardType="email-address"
            label="Email"
            onChangeText={(value) => {
              setEmail(value);
              setEmailError(null);
              setFormError(null);
            }}
            onSubmitEditing={() => void submit()}
            placeholder="you@example.com"
            returnKeyType="next"
            textContentType="emailAddress"
            value={email}
          />
          <TextField
            autoCapitalize="none"
            autoComplete="password"
            editable={!saving}
            error={passwordError}
            label="Password"
            onChangeText={(value) => {
              setPassword(value);
              setPasswordError(null);
              setFormError(null);
            }}
            onSubmitEditing={() => void submit()}
            placeholder="Password"
            rightAction={
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={
                  showPassword ? "Hide password" : "Show password"
                }
                disabled={saving}
                onPress={() => setShowPassword((value) => !value)}
              >
                <Text style={{ color: colors.sky, fontWeight: "600" }}>
                  {showPassword ? "Hide" : "Show"}
                </Text>
              </Pressable>
            }
            secureTextEntry={!showPassword}
            textContentType="password"
            value={password}
          />
          <Link
            href={"/forgot-password" as Href}
            style={{ alignSelf: "flex-end", color: colors.sky, fontSize: 14 }}
          >
            Forgot password?
          </Link>
          {formError ? (
            <Text accessibilityLiveRegion="polite" style={{ color: "#A03A3A" }}>
              {formError}
            </Text>
          ) : null}
          <PrimaryButton
            disabled={saving}
            label={saving ? "Signing in…" : "Sign in"}
            onPress={() => void submit()}
          />
          <Link
            href={"/sign-up" as Href}
            style={{ color: colors.sky, fontSize: 16, textAlign: "center" }}
          >
            Create an account
          </Link>
        </View>
      </Screen>
    </KeyboardAvoidingView>
  );
}
