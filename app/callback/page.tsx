"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import {
  clearStoredPkceVerifier,
  clearStoredSpotifyAuthState,
  getStoredSpotifyAuthState,
} from "@/src/lib/spotify/pkce";
import { exchangeCodeForToken } from "@/src/lib/spotify/token";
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
        : "Completing Spotify sign-in...";

  useEffect(() => {
    if (status !== "ready" || !code) return;

    const authCode = code;
    let cancelled = false;

    async function run() {
      try {
        const token = await exchangeCodeForToken(authCode);
        if (cancelled) return;

        clearStoredSpotifyAuthState();
        clearStoredPkceVerifier();

        console.log("Spotify token", token);

        router.replace("/app");
      } catch (err) {
        console.error(err);
      }
    }

    run();

    return () => {
      cancelled = true;
    };
  }, [code, router, status]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-(--surface) px-6">
      <Surface className="w-full max-w-lg text-center">
        <h1 className="text-2xl text-white">Spotify Callback</h1>
        <p className="mt-4 text-sm text-white/70">{message}</p>

        {status === "ready" ? (
          <p className="mt-6 text-xs uppercase tracking-[0.2em] text-emerald-300">
            Exchanging token…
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
