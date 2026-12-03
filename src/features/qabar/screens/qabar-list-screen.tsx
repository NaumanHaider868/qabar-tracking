import { router, type Href } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { AppText, PageHeader, RoundButton, Screen, TextField } from '@/components/shared';
import { useApp } from '@/state';

import { QabarRow } from '../components/qabar-row';
import { styles } from './qabar-list-screen.styles';

export function QabarListScreen() {
  const { qabars } = useApp();
  const [query, setQuery] = useState('');
  const needle = query.trim().toLowerCase();
  const visible = qabars.filter((qabar) => {
    if (!needle) {
      return true;
    }
    return [qabar.fullName, qabar.cemeteryName, qabar.plot, qabar.landmark]
      .join(' ')
      .toLowerCase()
      .includes(needle);
  });

  return (
    <Screen bottomInset={false} topInset>
      <PageHeader
        action={
          <RoundButton
            accessibilityLabel="Add a grave"
            icon="add"
            onPress={() => router.push('/qabar/add' as Href)}
          />
        }
        eyebrow="Places you keep"
        subtitle="The way back, written down."
        title="Graves"
      />
      <View style={styles.search}>
        <TextField
          autoCapitalize="none"
          label="Find a grave"
          onChangeText={setQuery}
          placeholder="Name or place"
          value={query}
        />
      </View>
      {visible.length === 0 ? (
        <AppText variant="meta">
          {qabars.length === 0
            ? 'No graves yet. Add a place while you still remember the way.'
            : 'Nothing matches that search.'}
        </AppText>
      ) : (
        visible.map((qabar) => <QabarRow key={qabar.id} qabar={qabar} />)
      )}
    </Screen>
  );
}
