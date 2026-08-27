import type { Metadata } from "next";
import { Big_Shoulders, Work_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/profile";

const display = Big_Shoulders({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--display-raw",
  display: "swap",
});

const body = Work_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--body-raw",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--mono-raw",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${profile.identity.name} — ${profile.identity.title}`,
  description: profile.hero.positioning,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
