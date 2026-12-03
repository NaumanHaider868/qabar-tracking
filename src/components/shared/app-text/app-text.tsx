import { Text, type TextProps, type TextStyle } from 'react-native';

import { styles } from './app-text.styles';

type AppTextVariant = 'display' | 'title' | 'name' | 'body' | 'meta' | 'arabic';

type AppTextProps = TextProps & {
  variant?: AppTextVariant;
};

const variantStyle: Record<AppTextVariant, TextStyle> = {
  display: styles.display,
  title: styles.title,
  name: styles.name,
  body: styles.body,
  meta: styles.meta,
  arabic: styles.arabic,
};

export function AppText({ variant = 'body', style, ...rest }: AppTextProps) {
  return <Text style={[variantStyle[variant], style]} {...rest} />;
}
