import { Redirect, Tabs, type Href } from 'expo-router';

import { AppTabBar } from '@/components/shared';
import { useSession } from '@/state';

export default function TabLayout() {
  const { ready, session } = useSession();

  if (!ready) {
    return null;
  }

  if (!session) {
    return <Redirect href={'/sign-in' as Href} />;
  }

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
