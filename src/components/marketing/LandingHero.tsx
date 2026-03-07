"use client";

import Link from "next/link";
import GradientBackground from "../layout/GradientBackground";
import H1 from "../layout/H1";
import Image from "next/image";

export default function LandingHero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-(--surface)">
      <GradientBackground />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-6 text-center">
        <H1>DJ Mixer</H1>

        <p className="mt-6 text-lg text-white/70 sm:text-xl">
          Spotify DJ Performance Console
        </p>

        <p className="mt-4 max-w-xl text-sm text-white/50 sm:text-base">
          Perform your playlists. Shape the vibe. Control the room.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <Link
            href="/api/auth/spotify/login"
            className="inline-flex h-12 items-center justify-center rounded-md bg-[#1DB954] px-8 space-x-2 text-sm font-semibold text-black transition hover:brightness-115 active:brightness-95"
          >
            <span>Sign in with Spotify</span>
            <Image
              src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/spotify.svg"
              alt="Spotify"
              width={25}
              height={25}
            />
          </Link>

          <Link
            href="#learn"
            className="inline-flex h-12 px-8 items-center justify-center rounded-md text-sm font-medium text-white/60 transition border border-transparent hover:text-white hover:bg-white/5 hover:border-white/15"
          >
            Learn more
          </Link>
        </div>
      </div>
    </section>
  );
}
