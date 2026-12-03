import { useLocalSearchParams } from 'expo-router';

import { QabarDetailScreen } from '@/features/qabar';
import { singleParam } from '@/lib/route-param';

export default function QabarDetailRoute() {
  const params = useLocalSearchParams<{ id: string }>();
  return <QabarDetailScreen qabarId={singleParam(params.id)} />;
}
