import type { Metadata } from "next";
import { Audiowide, Nunito, Press_Start_2P } from "next/font/google";
import "./globals.css";
import Footer from "@/src/components/layout/Footer";
import { Toaster } from "sonner";

const audiowide = Audiowide({
  variable: "--font-audiowide",
  weight: "400",
  subsets: ["latin"],
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

const pressStart2P = Press_Start_2P({
  variable: "--font-press-start-2p",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Audio Pilot OS",
  description: "DJ mixer for Wei",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body
        className={`
          ${audiowide.variable}
          ${nunito.variable}
          ${pressStart2P.variable}
          h-full
          overflow-hidden
          bg-(--surface)
          text-(--text-primary)
          antialiased
        `}
      >
        <div className="flex h-dvh w-full flex-col overflow-hidden">
          <main className="min-h-0 flex-1 overflow-auto">{children}</main>
          <Footer />
        </div>

        <Toaster richColors position="top-center" />
      </body>
    </html>
  );
}
