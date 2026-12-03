import DateTimePicker from '@react-native-community/datetimepicker';
import { router, type Href } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, Text, View } from 'react-native';

import { AppText, PrimaryButton, RoundButton, Screen, TextField } from '@/components/shared';
import { formatVisitDate, todayIso } from '@/lib/format-date';
import { useApp } from '@/state';
import type { Coordinates, QabarRelationship } from '@/types';

import { readCurrentLocation } from '../lib/read-location';
import { relationshipLabel, relationshipOptions } from '../lib/relationship-label';
import { styles } from './qabar-form-screen.styles';

export function QabarFormScreen() {
  const { addQabar, addMemory } = useApp();
  const [fullName, setFullName] = useState('');
  const [relationship, setRelationship] = useState<QabarRelationship>('father');
  const [passedOn, setPassedOn] = useState<string | null>(null);
  const [showDate, setShowDate] = useState(false);
  const [cemeteryName, setCemeteryName] = useState('');
  const [moreOpen, setMoreOpen] = useState(false);
  const [section, setSection] = useState('');
  const [row, setRow] = useState('');
  const [plot, setPlot] = useState('');
  const [note, setNote] = useState('');
  const [memory, setMemory] = useState('');
  const [coordinates, setCoordinates] = useState<Coordinates | null>(null);
  const [savingLocation, setSavingLocation] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const dateValue = passedOn ? isoToDate(passedOn) : new Date();

  async function onSaveLocation() {
    setError(null);
    setSavingLocation(true);
    try {
      const next = await readCurrentLocation();
      if (next) {
        setCoordinates(next);
      }
    } catch {
      setError('The location could not be read. Turn location on and try again.');
    } finally {
      setSavingLocation(false);
    }
  }

  function onSave() {
    if (!fullName.trim()) {
      setError('Write the name of the person.');
      return;
    }
    if (!coordinates) {
      setError('Save the location before you keep this grave.');
      return;
    }

    const qabar = addQabar({
      fullName,
      relationship,
      cemeteryName,
      section,
      row,
      plot,
      landmark: '',
      passedOn,
      note,
      coordinates,
    });
    if (memory.trim()) {
      addMemory({ qabarId: qabar.id, body: memory });
    }
    setError(null);
    router.replace(`/qabar/${qabar.id}` as Href);
  }

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.flex}>
      <Screen
        header={
          <View style={styles.top}>
            <RoundButton accessibilityLabel="Back" icon="back" onPress={() => router.back()} />
            <View style={styles.topCopy}>
              <Text style={styles.eyebrow}>A place to remember</Text>
              <AppText variant="title">New grave</AppText>
            </View>
          </View>
        }
        topInset>
        <View style={styles.form}>
          <TextField
            autoCapitalize="words"
            label="Name"
            onChangeText={setFullName}
            placeholder="Abdul Rahman Khan"
            value={fullName}
          />

          <View>
            <Text style={styles.label}>Who they were</Text>
            <View style={styles.choices}>
              {relationshipOptions.map((option) => {
                const selected = option === relationship;
                return (
                  <Pressable
                    key={option}
                    onPress={() => setRelationship(option)}
                    style={[styles.choice, selected && styles.choiceOn]}>
                    <Text style={[styles.choiceLabel, selected && styles.choiceLabelOn]}>
                      {relationshipLabel(option)}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <View>
            <Text style={styles.label}>Date of passing</Text>
            <Pressable onPress={() => setShowDate(true)} style={styles.dateButton}>
              <Text style={passedOn ? styles.dateValue : styles.dateHint}>
                {passedOn ? formatVisitDate(passedOn) : 'Choose the date'}
              </Text>
            </Pressable>
            {showDate ? (
              <DateTimePicker
                display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                maximumDate={new Date()}
                mode="date"
                onChange={(event, selected) => {
                  if (Platform.OS !== 'ios') {
                    setShowDate(false);
                  }
                  if (event.type === 'dismissed' || !selected) {
                    return;
                  }
                  setPassedOn(todayIso(selected));
                }}
                value={dateValue}
              />
            ) : null}
            {Platform.OS === 'ios' && showDate ? (
              <Pressable onPress={() => setShowDate(false)}>
                <Text style={styles.dateDone}>Done</Text>
              </Pressable>
            ) : null}
          </View>

          <TextField
            autoCapitalize="words"
            label="Graveyard"
            onChangeText={setCemeteryName}
            placeholder="Miani Sahab"
            value={cemeteryName}
          />

          <View>
            <Text style={styles.label}>Location</Text>
            <Pressable
              disabled={savingLocation}
              onPress={() => void onSaveLocation()}
              style={[styles.location, coordinates && styles.locationOn]}>
              <Text style={styles.locationTitle}>
                {savingLocation ? 'Reading location…' : coordinates ? 'Location saved' : 'Save this location'}
              </Text>
              <AppText variant="meta">
                {coordinates
                  ? 'Taken from where you are standing.'
                  : 'Stand at the grave. If location is off, you will be asked to turn it on.'}
              </AppText>
            </Pressable>
          </View>

          <Pressable onPress={() => setMoreOpen((open) => !open)} style={styles.more}>
            <Text style={styles.moreTitle}>More options</Text>
            <Text style={styles.moreHint}>{moreOpen ? 'Hide' : 'Section, row, and plot'}</Text>
          </Pressable>
          {moreOpen ? (
            <View style={styles.trio}>
              <View style={styles.trioItem}>
                <TextField label="Section" onChangeText={setSection} placeholder="B" value={section} />
              </View>
              <View style={styles.trioItem}>
                <TextField label="Row" onChangeText={setRow} placeholder="3" value={row} />
              </View>
              <View style={styles.trioItem}>
                <TextField label="Plot" onChangeText={setPlot} placeholder="14" value={plot} />
              </View>
            </View>
          ) : null}

          <TextField
            label="A memory"
            multiline
            onChangeText={setMemory}
            placeholder="Friday tea after work, and the way he laughed."
            value={memory}
          />
          <TextField
            label="A note"
            multiline
            onChangeText={setNote}
            placeholder="Anything you want to remember when you arrive."
            value={note}
          />

          {error ? <AppText style={styles.error}>{error}</AppText> : null}
          <PrimaryButton label="Save this grave" onPress={onSave} />
        </View>
      </Screen>
    </KeyboardAvoidingView>
  );
}

function isoToDate(isoDate: string) {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Date(year, (month ?? 1) - 1, day ?? 1);
}
