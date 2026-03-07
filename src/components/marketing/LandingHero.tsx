import GradientBackground from "../layout/GradientBackground";
import H1 from "../layout/H1";
import LandingPageNav from "./LandingPageNav";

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

        <LandingPageNav />
      </div>
    </section>
  );
}
