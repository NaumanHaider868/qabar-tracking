import { loadAsync, type FontSource } from 'expo-font';
import { SymbolView } from 'expo-symbols';
import regular from 'expo-symbols/androidWeights/regular';
import { useEffect, useState } from 'react';
import { Platform, Text, View } from 'react-native';

import { colors } from '@/theme';

type IconName =
  | 'home'
  | 'graves'
  | 'quran'
  | 'visits'
  | 'bell'
  | 'back'
  | 'check'
  | 'play'
  | 'pause'
  | 'next'
  | 'add';

const symbols = {
  home: { ios: 'house', android: 'home', web: 'home', glyph: 59530 },
  graves: { ios: 'mappin.and.ellipse', android: 'location_on', web: 'location_on', glyph: 57544 },
  quran: { ios: 'book.closed', android: 'menu_book', web: 'menu_book', glyph: 59929 },
  visits: { ios: 'clock', android: 'schedule', web: 'schedule', glyph: 59573 },
  bell: { ios: 'bell', android: 'notifications', web: 'notifications', glyph: 59380 },
  back: { ios: 'chevron.left', android: 'arrow_back', web: 'arrow_back', glyph: 58820 },
  check: { ios: 'checkmark', android: 'check', web: 'check', glyph: 58826 },
  play: { ios: 'play.fill', android: 'play_arrow', web: 'play_arrow', glyph: 57399 },
  pause: { ios: 'pause.fill', android: 'pause', web: 'pause', glyph: 57396 },
  next: { ios: 'forward.end.fill', android: 'skip_next', web: 'skip_next', glyph: 57412 },
  add: { ios: 'plus', android: 'add', web: 'add', glyph: 57669 },
} as const;

type AppIconProps = {
  name: IconName;
  size?: number;
  tintColor?: string;
};

let fontReady: Promise<boolean> | null = null;

function loadIconFont() {
  if (!fontReady) {
    fontReady = loadAsync({
      [regular.name]: { uri: regular.font } as FontSource,
    }).then(
      () => true,
      () => false,
    );
  }
  return fontReady;
}

export function AppIcon({ name, size = 22, tintColor = colors.ink }: AppIconProps) {
  const symbol = symbols[name];

  if (Platform.OS === 'ios') {
    return (
      <SymbolView
        name={{ ios: symbol.ios, android: symbol.android, web: symbol.web }}
        size={size}
        tintColor={tintColor}
      />
    );
  }

  return <CenteredSymbol glyph={symbol.glyph} size={size} tintColor={tintColor} />;
}

function CenteredSymbol({ glyph, size, tintColor }: { glyph: number; size: number; tintColor: string }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    loadIconFont().then((loaded) => {
      if (active && loaded) {
        setReady(true);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      {ready ? (
        <Text
          allowFontScaling={false}
          style={{
            fontFamily: regular.name,
            fontSize: size,
            lineHeight: size,
            width: size,
            height: size,
            color: tintColor,
            textAlign: 'center',
            textAlignVertical: 'center',
            includeFontPadding: false,
          }}>
          {String.fromCharCode(glyph)}
        </Text>
      ) : null}
    </View>
  );
}
