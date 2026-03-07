import LegalPageShell from "@/src/components/legal/LegalPageShell";
import PolicySection from "@/src/components/legal/PolicySection";
import LegalPageHeader from "@/src/components/legal/LegalPageHeader";

export const metadata = {
  title: "Terms | Audio Pilot OS",
};

export default function TermsPage() {
  return (
    <LegalPageShell>
      <LegalPageHeader heading="Terms of Use" lastUpdated="March 7, 2026">
        <p className="max-w-2xl text-sm leading-7 text-white/70">
          By accessing or using Audio Pilot OS, you agree to these Terms of Use.
          If you do not agree, do not use the service.
        </p>
      </LegalPageHeader>

      <PolicySection title="Use of the Service">
        <p>
          Audio Pilot OS is provided for personal and lawful use. You agree not
          to misuse the service, attempt unauthorized access, or interfere with
          normal operation.
        </p>
      </PolicySection>

      <PolicySection title="Third-Party Services">
        <p>
          Audio Pilot OS relies on third-party services including Spotify. Your
          use of those services remains subject to their own terms.
        </p>
      </PolicySection>

      <PolicySection title="User Responsibility">
        <p>
          You are responsible for your account activity and for ensuring that
          your use of Audio Pilot OS complies with applicable law and any
          platform rules tied to connected services.
        </p>
      </PolicySection>

      <PolicySection title="Availability">
        <p>
          The service may be updated, changed, suspended, or discontinued at any
          time. Uninterrupted availability is not guaranteed.
        </p>
      </PolicySection>

      <PolicySection title="Intellectual Property">
        <p>
          Audio Pilot OS, including its design, branding, and interface, is
          protected by intellectual property laws.
        </p>
      </PolicySection>

      <PolicySection title="Disclaimer">
        <p>
          The service is provided as-is and as-available without warranties of
          any kind.
        </p>
      </PolicySection>

      <PolicySection title="Limitation of Liability">
        <p>
          To the fullest extent permitted by law, Audio Pilot OS and its
          operators will not be liable for indirect, incidental, special,
          consequential, or punitive damages arising from your use of the
          service.
        </p>
      </PolicySection>

      <PolicySection title="Changes to These Terms">
        <p>
          These terms may be updated from time to time. Continued use of Audio
          Pilot OS after changes become effective constitutes acceptance of the
          revised terms.
        </p>
      </PolicySection>
    </LegalPageShell>
  );
}
