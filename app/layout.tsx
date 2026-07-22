import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { profile } from "@/lib/data";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.role}`,
  description: profile.bio,
  keywords: [
    "Software Engineer",
    "Backend Developer",
    "Laravel",
    "Next.js",
    "TypeScript",
    "HRIS",
    profile.name,
  ],
  authors: [{ name: profile.name }],
  openGraph: {
    title: `${profile.name} — ${profile.role}`,
    description: profile.tagline,
    type: "website",
  },
};

/**
 * Runs before first paint, so a returning dark-mode visitor never sees a
 * white flash. Light is the default: the class is only added when the user
 * has explicitly chosen dark before.
 */
const themeScript = `(function(){try{if(localStorage.getItem('theme')==='dark'){document.documentElement.classList.add('dark')}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={manrope.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans theme-transition">{children}</body>
    </html>
  );
}
