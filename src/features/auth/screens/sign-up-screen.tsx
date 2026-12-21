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

export function SignUpScreen() {
  const { ready, session } = useSession();
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string | null>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  if (ready && session) {
    return <Redirect href={"/" as Href} />;
  }

  async function submit() {
    if (saving) return;
    const cleanEmail = email.trim();
    const nextErrors: Record<string, string | null> = {
      email: !cleanEmail
        ? "Email is required."
        : !isValidEmail(cleanEmail)
          ? "Enter a valid email address."
          : null,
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
    if (Object.values(nextErrors).some(Boolean)) return;

    setSaving(true);
    try {
      const { data, error } = await supabase.auth.signUp({
        email: cleanEmail,
        password,
        options: { data: { displayName: displayName.trim() || undefined } },
      });
      if (error) throw error;
      if (!data.session) {
        router.replace({
          pathname: "/confirm-email",
          params: { email: cleanEmail },
        } as never);
        return;
      }
      router.replace("/" as Href);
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
        <AppText variant="title">Create account</AppText>
        <AppText variant="meta">Keep memories and visits close</AppText>
        <View style={{ gap: spacing.lg, marginTop: spacing.lg }}>
          <TextField
            autoComplete="name"
            editable={!saving}
            label="Display name"
            onChangeText={setDisplayName}
            placeholder="Muhammad Ali"
            textContentType="name"
            value={displayName}
          />
          <TextField
            autoCapitalize="none"
            autoComplete="email"
            editable={!saving}
            error={errors.email}
            keyboardType="email-address"
            label="Email"
            onChangeText={(value) => {
              setEmail(value);
              setErrors((current) => ({ ...current, email: null }));
              setFormError(null);
            }}
            placeholder="you@example.com"
            textContentType="emailAddress"
            value={email}
          />
          <TextField
            autoCapitalize="none"
            autoComplete="new-password"
            editable={!saving}
            error={errors.password}
            label="Password"
            onChangeText={(value) => {
              setPassword(value);
              setErrors((current) => ({ ...current, password: null }));
              setFormError(null);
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
              setFormError(null);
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
          <PrimaryButton
            disabled={saving}
            label={saving ? "Creating account…" : "Create account"}
            onPress={() => void submit()}
          />
          <Link
            href={"/sign-in" as Href}
            style={{ color: colors.sky, fontSize: 16, textAlign: "center" }}
          >
            I already have an account
          </Link>
        </View>
      </Screen>
    </KeyboardAvoidingView>
  );
}
