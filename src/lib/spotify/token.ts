import { getStoredPkceVerifier } from "@/src/lib/spotify/pkce";

const SPOTIFY_TOKEN_URL = "https://accounts.spotify.com/api/token";

export type SpotifyTokenResponse = {
  access_token: string;
  token_type: "Bearer";
  expires_in: number;
  refresh_token?: string;
  scope: string;
};

export async function exchangeCodeForToken(code: string) {
  const clientId = process.env.NEXT_PUBLIC_SPOTIFY_CLIENT_ID;

  if (!clientId) {
    throw new Error("Missing NEXT_PUBLIC_SPOTIFY_CLIENT_ID");
  }

  const codeVerifier = getStoredPkceVerifier();

  if (!codeVerifier) {
    throw new Error("Missing PKCE code verifier");
  }

  const redirectUri = `${window.location.origin}/callback`;

  const body = new URLSearchParams({
    client_id: clientId,
    grant_type: "authorization_code",
    code,
    redirect_uri: redirectUri,
    code_verifier: codeVerifier,
  });

  const res = await fetch(SPOTIFY_TOKEN_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body,
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Token exchange failed: ${text}`);
  }

  return (await res.json()) as SpotifyTokenResponse;
}
