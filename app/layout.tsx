import type { Metadata } from "next";
import { Syne, DM_Sans, DM_Mono } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  variable: "--font-dm-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Malik Maith — AI Engineer & Developer",
  description:
    "I build AI-powered applications and multi-agent systems using Claude Code.",
  openGraph: {
    title: "Malik Maith — AI Engineer & Developer",
    description:
      "I build AI-powered applications and multi-agent systems using Claude Code.",
    type: "website",
    siteName: "Malik Maith",
  },
  twitter: {
    card: "summary_large_image",
    title: "Malik Maith — AI Engineer & Developer",
    description:
      "I build AI-powered applications and multi-agent systems using Claude Code.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${dmSans.variable} ${dmMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
