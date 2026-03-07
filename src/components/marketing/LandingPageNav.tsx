"use client";

import Image from "next/image";
import Link from "next/link";

export default function LandingPageNav() {
  return (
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
  );
}
