import Link from "next/link";

export default function FooterNav() {
  return (
    <nav className="space-x-6">
      <Link href="/privacy" className="transition-colors hover:text-white/80">
        Privacy
      </Link>

      <Link href="/terms" className="transition-colors hover:text-white/80">
        Terms
      </Link>

      <Link href="/about" className="transition-colors hover:text-white/80">
        About
      </Link>
    </nav>
  );
}
