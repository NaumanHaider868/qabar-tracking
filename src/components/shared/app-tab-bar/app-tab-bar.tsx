import { Pressable, Text, View } from 'react-native';
import type { EdgeInsets } from 'react-native-safe-area-context';

import { useScreenInsets } from '@/hooks/use-screen-insets';
import { colors, spacing } from '@/theme';

import { AppIcon } from '../app-icon';
import { styles } from './app-tab-bar.styles';

const tabs = {
  index: { label: 'Home', icon: 'home' },
  qabars: { label: 'Graves', icon: 'graves' },
  quran: { label: 'Quran', icon: 'quran' },
  visits: { label: 'Visits', icon: 'visits' },
} as const;

type AppTabBarProps = {
  state: {
    index: number;
    routes: { key: string; name: string }[];
  };
  navigateToTab: (routeKey: string) => void;
  insets?: EdgeInsets;
};

export function AppTabBar({ state, navigateToTab, insets }: AppTabBarProps) {
  const { bottom } = useScreenInsets(insets);
  const focusedKey = state.routes[state.index]?.key;

  return (
    <View style={[styles.bar, { paddingBottom: bottom + spacing.sm }]}>
      {state.routes.map((route) => {
        const item = tabs[route.name as keyof typeof tabs];
        if (!item) {
          return null;
        }
        const focused = route.key === focusedKey;
        const tint = focused ? colors.sky : colors.inkSoft;

        return (
          <Pressable
            key={route.key}
            accessibilityRole="button"
            accessibilityState={{ selected: focused }}
            android_ripple={{ color: 'transparent', radius: 0 }}
            onPress={() => navigateToTab(route.key)}
            style={styles.item}>
            <View
              collapsable={false}
              style={focused ? [styles.iconWrap, styles.iconWrapOn] : styles.iconWrap}>
              <AppIcon name={item.icon} size={20} tintColor={tint} />
            </View>
            <Text style={focused ? [styles.label, styles.labelOn] : styles.label}>{item.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
