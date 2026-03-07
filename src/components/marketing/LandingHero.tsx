import GradientBackground from "../layout/GradientBackground";
import Surface from "../layout/Surface";
import LandingPageNav from "./LandingPageNav";
import MarketingStatement from "./MarketingStatement";

export default function LandingHero() {
  return (
    <section className="relative flex h-full min-h-full items-center justify-center overflow-hidden bg-(--surface)">
      <GradientBackground />
      <Surface>
        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-6 text-center">
          <MarketingStatement />
          <LandingPageNav />
        </div>
      </Surface>
    </section>
  );
}
