import {
  Poppins_100Thin,
  Poppins_100Thin_Italic,
  Poppins_200ExtraLight,
  Poppins_200ExtraLight_Italic,
  Poppins_300Light,
  Poppins_300Light_Italic,
  Poppins_400Regular,
  Poppins_400Regular_Italic,
  Poppins_500Medium,
  Poppins_500Medium_Italic,
  Poppins_600SemiBold,
  Poppins_600SemiBold_Italic,
  Poppins_700Bold,
  Poppins_700Bold_Italic,
  Poppins_800ExtraBold,
  Poppins_800ExtraBold_Italic,
  Poppins_900Black,
  Poppins_900Black_Italic,
} from '@expo-google-fonts/poppins';
import {
  Roboto_100Thin,
  Roboto_100Thin_Italic,
  Roboto_200ExtraLight,
  Roboto_200ExtraLight_Italic,
  Roboto_300Light,
  Roboto_300Light_Italic,
  Roboto_400Regular,
  Roboto_400Regular_Italic,
  Roboto_500Medium,
  Roboto_500Medium_Italic,
  Roboto_600SemiBold,
  Roboto_600SemiBold_Italic,
  Roboto_700Bold,
  Roboto_700Bold_Italic,
  Roboto_800ExtraBold,
  Roboto_800ExtraBold_Italic,
  Roboto_900Black,
  Roboto_900Black_Italic,
} from '@expo-google-fonts/roboto';
import type { FontFamilyDefinition, FontSource } from 'expo-font';

type FaceStyle = 'normal' | 'italic';
type Face = readonly [FontSource, number, FaceStyle];

function family(fontFamily: string, cuts: readonly Face[]): FontFamilyDefinition {
  return {
    fontFamily,
    fontDefinitions: cuts.map(([path, weight, style]) => ({ path, weight, style })),
  };
}

export const appFonts = [
  family('Poppins', [
    [Poppins_100Thin, 100, 'normal'],
    [Poppins_100Thin_Italic, 100, 'italic'],
    [Poppins_200ExtraLight, 200, 'normal'],
    [Poppins_200ExtraLight_Italic, 200, 'italic'],
    [Poppins_300Light, 300, 'normal'],
    [Poppins_300Light_Italic, 300, 'italic'],
    [Poppins_400Regular, 400, 'normal'],
    [Poppins_400Regular_Italic, 400, 'italic'],
    [Poppins_500Medium, 500, 'normal'],
    [Poppins_500Medium_Italic, 500, 'italic'],
    [Poppins_600SemiBold, 600, 'normal'],
    [Poppins_600SemiBold_Italic, 600, 'italic'],
    [Poppins_700Bold, 700, 'normal'],
    [Poppins_700Bold_Italic, 700, 'italic'],
    [Poppins_800ExtraBold, 800, 'normal'],
    [Poppins_800ExtraBold_Italic, 800, 'italic'],
    [Poppins_900Black, 900, 'normal'],
    [Poppins_900Black_Italic, 900, 'italic'],
  ]),
  family('Roboto', [
    [Roboto_100Thin, 100, 'normal'],
    [Roboto_100Thin_Italic, 100, 'italic'],
    [Roboto_200ExtraLight, 200, 'normal'],
    [Roboto_200ExtraLight_Italic, 200, 'italic'],
    [Roboto_300Light, 300, 'normal'],
    [Roboto_300Light_Italic, 300, 'italic'],
    [Roboto_400Regular, 400, 'normal'],
    [Roboto_400Regular_Italic, 400, 'italic'],
    [Roboto_500Medium, 500, 'normal'],
    [Roboto_500Medium_Italic, 500, 'italic'],
    [Roboto_600SemiBold, 600, 'normal'],
    [Roboto_600SemiBold_Italic, 600, 'italic'],
    [Roboto_700Bold, 700, 'normal'],
    [Roboto_700Bold_Italic, 700, 'italic'],
    [Roboto_800ExtraBold, 800, 'normal'],
    [Roboto_800ExtraBold_Italic, 800, 'italic'],
    [Roboto_900Black, 900, 'normal'],
    [Roboto_900Black_Italic, 900, 'italic'],
  ]),
];
