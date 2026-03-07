import CopyrightStatement from "../marketing/CopyrightStatement";
import FooterNav from "./FooterNav";

export default function Footer() {
  return (
    <footer className="shrink-0 border-t border-white/10 bg-white/5">
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-3 px-6 py-3 text-xs text-white/50">
        <FooterNav />
        {/* <nav className="space-x-4">
          <Link
            href="/privacy"
            className="transition-colors hover:text-white/80"
          >
            Privacy
          </Link>

          <Link href="/terms" className="transition-colors hover:text-white/80">
            Terms
          </Link>

          <Link href="/about" className="transition-colors hover:text-white/80">
            About
          </Link>
        </nav> */}
        <span className="mx-1 text-white/20">•</span>
        <CopyrightStatement className="text-white/15" />
      </div>
    </footer>
  );
}
