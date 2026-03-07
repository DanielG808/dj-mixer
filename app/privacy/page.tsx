import LegalPageHeader from "@/src/components/legal/LegalPageHeader";
import LegalPageShell from "@/src/components/legal/LegalPageShell";
import PolicySection from "@/src/components/legal/PolicySection";

export const metadata = {
  title: "Privacy | Audio Pilot OS",
};

export default function PrivacyPage() {
  return (
    <LegalPageShell>
      <LegalPageHeader heading="Privacy Policy" lastUpdated="March 7, 2026">
        <p className="max-w-2xl text-sm leading-7 text-white/70">
          By accessing or using Audio Pilot OS, you agree to these Terms of Use.
          If you do not agree, do not use the service.
        </p>
      </LegalPageHeader>

      <PolicySection title="Information We Collect">
        <p>
          Audio Pilot OS may collect basic account and usage information needed
          to operate the product. If you sign in with Spotify, the app may
          receive limited account information and playlist-related data made
          available through Spotify’s authorization flow.
        </p>
      </PolicySection>

      <PolicySection title="How We Use Information">
        <p>
          Information is used to authenticate your account, connect your music
          library, display playlists, support playback-related features, improve
          performance, and maintain the security and reliability of the app.
        </p>
      </PolicySection>

      <PolicySection title="Spotify Data">
        <p>
          If you connect Spotify, Audio Pilot OS may access data such as your
          profile information, playlists, and playback-related information,
          depending on the permissions you approve. That data is used only to
          provide the core experience and is not sold.
        </p>
      </PolicySection>

      <PolicySection title="Sharing">
        <p>
          Audio Pilot OS does not sell personal information. Data may be shared
          only when necessary to operate the service, comply with legal
          obligations, or integrate with services you choose to connect.
        </p>
      </PolicySection>

      <PolicySection title="Data Retention">
        <p>
          Information is kept only as long as reasonably necessary to provide
          the service, comply with legal obligations, resolve disputes, and
          enforce agreements.
        </p>
      </PolicySection>

      <PolicySection title="Security">
        <p>
          Reasonable safeguards are used to protect account and application
          data. No method of storage or transmission is completely secure.
        </p>
      </PolicySection>

      <PolicySection title="Your Choices">
        <p>
          You may choose whether to connect third-party services such as
          Spotify. If you no longer wish to use Audio Pilot OS with a connected
          account, you can revoke access through the relevant provider and stop
          using the app.
        </p>
      </PolicySection>
    </LegalPageShell>
  );
}
