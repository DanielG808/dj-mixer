import LegalPageShell from "@/src/components/legal/LegalPageShell";
import PolicySection from "@/src/components/legal/PolicySection";
import LegalPageHeader from "@/src/components/legal/LegalPageHeader";

export const metadata = {
  title: "About | Audio Pilot OS",
};

export default function AboutPage() {
  return (
    <LegalPageShell>
      <LegalPageHeader heading="About Audio Pilot OS">
        <p className="max-w-2xl text-sm leading-7 text-white/70">
          Audio Pilot OS is a Spotify-connected performance console built to
          make playlists feel live, expressive, and intentional.
        </p>
      </LegalPageHeader>

      <PolicySection title="The Idea">
        <p>
          Instead of treating a playlist like a static queue, Audio Pilot OS
          treats it like a performance surface designed for flow, energy, and
          control.
        </p>
      </PolicySection>

      <PolicySection title="What It Connects To">
        <p>
          Audio Pilot OS integrates with Spotify to power playlist access and
          playback-focused features.
        </p>
      </PolicySection>

      <PolicySection title="Design Philosophy">
        <p>
          Built around clarity, rhythm, and atmosphere with a cinematic, modern
          interface.
        </p>
      </PolicySection>

      <PolicySection title="Why It Exists">
        <p>
          Audio Pilot OS exists to bridge the gap between passive listening and
          active control for people who care about sequence, momentum, and the
          emotional shape of a room.
        </p>
      </PolicySection>
    </LegalPageShell>
  );
}
