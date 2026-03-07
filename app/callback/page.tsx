"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import {
  clearStoredSpotifyAuthState,
  getStoredSpotifyAuthState,
} from "@/src/lib/spotify/pkce";
import Surface from "@/src/components/layout/Surface";

export default function CallbackPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const code = searchParams.get("code");
  const state = searchParams.get("state");
  const error = searchParams.get("error");

  const storedState =
    typeof window !== "undefined" ? getStoredSpotifyAuthState() : null;

  const status = error
    ? "error"
    : !code
      ? "error"
      : !state || !storedState || state !== storedState
        ? "error"
        : "ready";

  const message = error
    ? `Spotify authorization failed: ${error}`
    : !code
      ? "Missing authorization code."
      : !state || !storedState || state !== storedState
        ? "Invalid Spotify auth state."
        : "Spotify authorization confirmed.";

  useEffect(() => {
    if (status !== "ready" || !code) {
      return;
    }

    clearStoredSpotifyAuthState();

    const timeout = window.setTimeout(() => {
      router.replace(`/callback?code=${encodeURIComponent(code)}`);
    }, 250);

    return () => window.clearTimeout(timeout);
  }, [code, router, status]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-(--surface) px-6">
      <Surface className="w-full max-w-lg text-center">
        <h1 className="text-2xl text-white">Spotify Callback</h1>
        <p className="mt-4 text-sm text-white/70">{message}</p>

        {status === "ready" ? (
          <p className="mt-6 text-xs uppercase tracking-[0.2em] text-emerald-300">
            Ready for token exchange
          </p>
        ) : (
          <p className="mt-6 text-xs uppercase tracking-[0.2em] text-rose-300">
            Authorization error
          </p>
        )}
      </Surface>
    </main>
  );
}
