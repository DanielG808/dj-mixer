const PKCE_CHARSET =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~";

export const SPOTIFY_CODE_VERIFIER_KEY = "spotify_code_verifier";
export const SPOTIFY_STATE_KEY = "spotify_auth_state";

export function generateCodeVerifier(length = 64) {
  const values = crypto.getRandomValues(new Uint8Array(length));

  return Array.from(
    values,
    (value) => PKCE_CHARSET[value % PKCE_CHARSET.length],
  ).join("");
}

function base64UrlEncode(buffer: ArrayBuffer) {
  return btoa(String.fromCharCode(...new Uint8Array(buffer)))
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

export async function generateCodeChallenge(codeVerifier: string) {
  const encoded = new TextEncoder().encode(codeVerifier);
  const digest = await crypto.subtle.digest("SHA-256", encoded);

  return base64UrlEncode(digest);
}

export function generateState(length = 16) {
  const values = crypto.getRandomValues(new Uint8Array(length));

  return Array.from(
    values,
    (value) => PKCE_CHARSET[value % PKCE_CHARSET.length],
  ).join("");
}

export function storePkceVerifier(codeVerifier: string) {
  sessionStorage.setItem(SPOTIFY_CODE_VERIFIER_KEY, codeVerifier);
}

export function getStoredPkceVerifier() {
  return sessionStorage.getItem(SPOTIFY_CODE_VERIFIER_KEY);
}

export function clearStoredPkceVerifier() {
  sessionStorage.removeItem(SPOTIFY_CODE_VERIFIER_KEY);
}

export function storeSpotifyAuthState(state: string) {
  sessionStorage.setItem(SPOTIFY_STATE_KEY, state);
}

export function getStoredSpotifyAuthState() {
  return sessionStorage.getItem(SPOTIFY_STATE_KEY);
}

export function clearStoredSpotifyAuthState() {
  sessionStorage.removeItem(SPOTIFY_STATE_KEY);
}

export function clearSpotifyPkceStorage() {
  clearStoredPkceVerifier();
  clearStoredSpotifyAuthState();
}
