import { Tabs } from 'expo-router';

import { AppTabBar } from '@/components/shared';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={(props) => (
        <AppTabBar insets={props.insets} navigateToTab={props.navigateToTab} state={props.state} />
      )}>
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="qabars" options={{ title: 'Graves' }} />
      <Tabs.Screen name="quran" options={{ title: 'Quran' }} />
      <Tabs.Screen name="visits" options={{ title: 'Visits' }} />
    </Tabs>
  );
}
