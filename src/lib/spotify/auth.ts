import {
  generateCodeChallenge,
  generateCodeVerifier,
  generateState,
  storePkceVerifier,
  storeSpotifyAuthState,
} from "@/src/lib/spotify/pkce";

const SPOTIFY_AUTHORIZE_URL = "https://accounts.spotify.com/authorize";

export const SPOTIFY_SCOPES = [
  "user-read-private",
  "playlist-read-private",
  "playlist-read-collaborative",
  "user-library-read",
  "user-modify-playback-state",
  "user-read-playback-state",
  "user-read-currently-playing",
].join(" ");

export async function redirectToSpotifyAuthorize() {
  const clientId = process.env.NEXT_PUBLIC_SPOTIFY_CLIENT_ID;

  if (!clientId) {
    throw new Error("Missing NEXT_PUBLIC_SPOTIFY_CLIENT_ID");
  }

  const codeVerifier = generateCodeVerifier();
  const codeChallenge = await generateCodeChallenge(codeVerifier);
  const state = generateState();
  const redirectUri = `${window.location.origin}/callback`;

  storePkceVerifier(codeVerifier);
  storeSpotifyAuthState(state);

  const params = new URLSearchParams({
    client_id: clientId,
    response_type: "code",
    redirect_uri: redirectUri,
    code_challenge_method: "S256",
    code_challenge: codeChallenge,
    state,
    scope: SPOTIFY_SCOPES,
  });

  window.location.assign(`${SPOTIFY_AUTHORIZE_URL}?${params.toString()}`);
}
