import { Link, type Href } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, View } from 'react-native';

import { AppText, PrimaryButton, Screen, TextField } from '@/components/shared';
import { ApiError, apiMessage } from '@/lib/api';
import { colors, spacing } from '@/theme';

type AuthFormProps = {
  title: string;
  submitLabel: string;
  alternateLabel: string;
  alternateHref: Href;
  onSubmit: (email: string, password: string) => Promise<string | null>;
};

export function AuthForm({ title, submitLabel, alternateLabel, alternateHref, onSubmit }: AuthFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function onPress() {
    setError(null);
    setNotice(null);
    if (!email.trim() || !password) {
      setError('Enter your email and password.');
      return;
    }
    setSaving(true);
    try {
      const nextNotice = await onSubmit(email.trim(), password);
      if (nextNotice) {
        setNotice(nextNotice);
      }
    } catch (caught) {
      if (caught instanceof ApiError) {
        setError(apiMessage(caught));
      } else if (caught instanceof Error) {
        setError(caught.message);
      } else {
        setError('The request could not be completed.');
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
      <Screen topInset>
        <AppText variant="title">{title}</AppText>
        <View style={{ gap: spacing.lg, marginTop: spacing.lg }}>
          <TextField
            autoCapitalize="none"
            keyboardType="email-address"
            label="Email"
            onChangeText={setEmail}
            placeholder="you@example.com"
            value={email}
          />
          <TextField
            autoCapitalize="none"
            label="Password"
            onChangeText={setPassword}
            placeholder="Password"
            secureTextEntry
            value={password}
          />
          {error ? <AppText variant="meta">{error}</AppText> : null}
          {notice ? <AppText variant="meta">{notice}</AppText> : null}
          <PrimaryButton disabled={saving} label={saving ? 'Please wait…' : submitLabel} onPress={() => void onPress()} />
          <Link href={alternateHref} style={{ color: colors.sky, fontSize: 16 }}>
            {alternateLabel}
          </Link>
        </View>
      </Screen>
    </KeyboardAvoidingView>
  );
}
