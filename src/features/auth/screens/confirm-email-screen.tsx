import { Link, useLocalSearchParams, type Href } from "expo-router";
import { useEffect, useState } from "react";
import { Text, View } from "react-native";

import { AppText, PrimaryButton, Screen } from "@/components/shared";
import { authErrorMessage } from "@/features/auth/auth-errors";
import { supabase } from "@/lib/supabase";
import { colors, spacing } from "@/theme";

export function ConfirmEmailScreen() {
  const params = useLocalSearchParams<{ email?: string }>();
  const email = typeof params.email === "string" ? params.email : "";
  const [seconds, setSeconds] = useState(45);
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (seconds <= 0) return;
    const timeout = setTimeout(
      () => setSeconds((current) => Math.max(0, current - 1)),
      1000,
    );
    return () => clearTimeout(timeout);
  }, [seconds]);

  async function resend() {
    if (!email || seconds > 0 || sending) return;
    setSending(true);
    setError(null);
    setNotice(null);
    try {
      const { error: resendError } = await supabase.auth.resend({
        type: "signup",
        email,
      });
      if (resendError) throw resendError;
      setNotice("Confirmation instructions were sent. Check your email.");
      setSeconds(45);
    } catch (caught) {
      setError(authErrorMessage(caught));
    } finally {
      setSending(false);
    }
  }

  return (
    <Screen topInset>
      <AppText variant="title">Confirm your email</AppText>
      <View style={{ gap: spacing.lg, marginTop: spacing.lg }}>
        <Text style={{ color: colors.inkSoft, lineHeight: 22 }}>
          We sent a confirmation link{email ? ` to ${email}` : ""}. Open the
          link to finish creating your account.
        </Text>
        {notice ? (
          <Text
            accessibilityLiveRegion="polite"
            style={{ color: colors.skyDeep }}
          >
            {notice}
          </Text>
        ) : null}
        {error ? (
          <Text accessibilityLiveRegion="polite" style={{ color: "#A03A3A" }}>
            {error}
          </Text>
        ) : null}
        <PrimaryButton
          disabled={seconds > 0 || sending || !email}
          label={
            sending
              ? "Sending…"
              : seconds > 0
                ? `Resend in ${seconds}s`
                : "Resend confirmation email"
          }
          onPress={() => void resend()}
        />
        <Link
          href={"/sign-in" as Href}
          style={{ color: colors.sky, fontSize: 16, textAlign: "center" }}
        >
          Back to sign in
        </Link>
      </View>
    </Screen>
  );
}
