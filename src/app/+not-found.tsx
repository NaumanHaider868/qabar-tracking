import { Link } from 'expo-router';

import { AppText, Screen } from '@/components/shared';
import { colors, spacing } from '@/theme';

export default function NotFound() {
  return (
    <Screen topInset>
      <AppText variant="title">This page is not in the app.</AppText>
      <Link href="/" style={{ color: colors.sky, fontSize: 16, marginTop: spacing.lg }}>
        Back home
      </Link>
    </Screen>
  );
}
