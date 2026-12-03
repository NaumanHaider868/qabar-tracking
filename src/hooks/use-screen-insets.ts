import { Dimensions, Platform, StatusBar, useWindowDimensions } from 'react-native';
import { initialWindowMetrics, useSafeAreaInsets, type EdgeInsets } from 'react-native-safe-area-context';

/** 3-button navigation is 48dp. Gesture bars are shorter, so this still clears both. */
const ANDROID_NAV_FALLBACK = 48;

function navigationBarSitsOutsideWindow(windowHeight: number) {
  const statusBar = StatusBar.currentHeight ?? 0;
  const outsideWindow = Dimensions.get('screen').height - windowHeight;
  return outsideWindow > statusBar + 20;
}

function bottomInset(reported: number, windowHeight: number) {
  if (reported > 0 || Platform.OS !== 'android') {
    return reported;
  }
  if (navigationBarSitsOutsideWindow(windowHeight)) {
    return 0;
  }
  return ANDROID_NAV_FALLBACK;
}

/**
 * Safe area that stays correct for gesture navigation and 3-button navigation.
 * Uses the live inset, the inset captured at startup, and any inset the navigator reports.
 * On Android, if the app is edge-to-edge and the system reports nothing, a fallback
 * keeps content above both navigation styles.
 */
export function useScreenInsets(reported?: Partial<EdgeInsets>) {
  const live = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const initial = initialWindowMetrics?.insets;
  const rawBottom = Math.max(live.bottom, initial?.bottom ?? 0, reported?.bottom ?? 0);

  return {
    top: Math.max(live.top, initial?.top ?? 0, reported?.top ?? 0),
    right: Math.max(live.right, initial?.right ?? 0, reported?.right ?? 0),
    bottom: bottomInset(rawBottom, height),
    left: Math.max(live.left, initial?.left ?? 0, reported?.left ?? 0),
  };
}
