import Constants from "expo-constants";
import * as Device from "expo-device";
import { Platform } from "react-native";

export function supabaseUrl(): string {
  const value =
    process.env.EXPO_PUBLIC_SUPABASE_URL ?? process.env.SUPABASE_URL;
  if (!value)
    throw new Error("EXPO_PUBLIC_SUPABASE_URL or SUPABASE_URL is missing.");
  return resolveLocalUrl(value);
}

export function supabasePublishableKey(): string {
  const value =
    process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    process.env.SUPABASE_ANON_KEY;
  if (!value)
    throw new Error(
      "EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY or SUPABASE_ANON_KEY is missing.",
    );
  return value;
}

export function apiBaseUrl(): string {
  const raw = (
    process.env.EXPO_PUBLIC_API_URL ??
    process.env.API_BASE_URL ??
    "http://localhost:3000"
  ).replace(/\/$/, "");
  return resolveLocalUrl(raw);
}

function resolveLocalUrl(raw: string): string {
  const url = new URL(raw);
  const localHost =
    url.hostname === "localhost" || url.hostname === "127.0.0.1";
  if (!localHost || Platform.OS === "web") {
    return raw;
  }

  if (Platform.OS === "android" && !Device.isDevice) {
    url.hostname = "10.0.2.2";
    return stripSlash(url);
  }

  if (Platform.OS === "ios" && !Device.isDevice) {
    return raw;
  }

  const hostUri =
    Constants.expoGoConfig?.debuggerHost ?? Constants.expoConfig?.hostUri;
  const host = hostUri?.split(":")[0];
  if (host && host !== "localhost" && host !== "127.0.0.1") {
    url.hostname = host;
  }
  return stripSlash(url);
}

function stripSlash(url: URL): string {
  return url.toString().replace(/\/$/, "");
}
