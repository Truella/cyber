import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PhishWise",
  description: "Self-paced anti-phishing training for LASU students",
};

import Link from 'next/link';

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div className="flex-1">{children}</div>
        <footer className="border-t border-zinc-200 px-4 py-4 text-sm text-zinc-600">
          <nav className="mx-auto flex w-full max-w-md flex-wrap gap-4">
            <Link href="/inspect" className="font-semibold underline">Inspector</Link>
            <Link href="/modules" className="font-semibold underline">Modules</Link>
            <Link href="/report" className="font-semibold underline">How to report</Link>
            <Link href="/feedback" className="font-semibold underline">Feedback</Link>
          </nav>
        </footer>
      </body>
    </html>
  );
}
