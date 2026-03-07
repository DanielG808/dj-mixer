import GradientBackground from "../layout/GradientBackground";
import H1 from "../layout/H1";
import LandingPageNav from "./LandingPageNav";
import MarketingStatement from "./MarketingStatement";

export default function LandingHero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-(--surface)">
      <GradientBackground />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-6 text-center">
        <MarketingStatement />

        <LandingPageNav />
      </div>
    </section>
  );
}
