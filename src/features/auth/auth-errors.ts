import { AuthError } from "@supabase/supabase-js";

export function authErrorMessage(error: unknown): string {
  if (!(error instanceof AuthError) && !(error instanceof Error)) {
    return "The request could not be completed. Check your connection and try again.";
  }

  const message =
    error instanceof Error
      ? error.message
      : "The request could not be completed.";
  const normalized = message.toLowerCase();

  if (/network|fetch|failed to fetch|connection/i.test(normalized)) {
    return "Network unavailable. Check your connection and try again.";
  }
  if (/invalid login credentials|invalid credentials/i.test(normalized)) {
    return "Email or password is incorrect.";
  }
  if (/email not confirmed|confirm your email/i.test(normalized)) {
    return "Please confirm your email before signing in.";
  }
  if (/user already registered|already been registered/i.test(normalized)) {
    return "An account already exists for this email.";
  }
  if (
    /password/i.test(normalized) &&
    /weak|short|characters/i.test(normalized)
  ) {
    return "Use a stronger password with at least 6 characters.";
  }
  if (/rate limit|too many requests/i.test(normalized)) {
    return "Too many attempts. Please wait and try again.";
  }
  return message;
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
