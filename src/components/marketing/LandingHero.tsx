"use client";

import Link from "next/link";

export default function LandingHero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[var(--surface)]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(167,139,250,0.15),transparent_40%),radial-gradient(circle_at_70%_60%,rgba(34,211,238,0.12),transparent_40%)]" />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-6 text-center">
        <h1 className="font-(family-name:--font-audiowide) text-5xl tracking-tight text-white sm:text-6xl">
          DJ Mixer
        </h1>

        <p className="mt-6 text-lg text-white/70 sm:text-xl">
          Spotify DJ Performance Console
        </p>

        <p className="mt-4 max-w-xl text-sm text-white/50 sm:text-base">
          Perform your playlists. Shape the vibe. Control the room.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <Link
            href="/api/auth/spotify/login"
            className="inline-flex h-12 items-center justify-center rounded-md bg-[#1DB954] px-8 text-sm font-semibold text-black transition hover:brightness-110 active:brightness-95"
          >
            Sign in with Spotify
          </Link>

          <Link
            href="#learn"
            className="text-sm font-medium text-white/60 transition hover:text-white"
          >
            Learn more
          </Link>
        </div>
      </div>
    </section>
  );
}
