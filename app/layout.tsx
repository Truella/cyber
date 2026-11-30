import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from 'next/link';
import "./globals.css";
import { AppHeader, BottomNav } from "@/components/chrome/Nav";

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

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <AppHeader />
        <div className="mx-auto w-full max-w-2xl flex-1 px-4 pb-24 sm:pb-10">{children}</div>
        <footer className="border-t border-slate-200 bg-white px-4 py-5 text-sm text-slate-600">
          <nav aria-label="Footer" className="mx-auto flex w-full max-w-2xl flex-wrap gap-x-5 gap-y-2 pb-16 sm:pb-0">
            <Link href="/inspect" className="font-semibold underline underline-offset-2">Link inspector</Link>
            <Link href="/modules" className="font-semibold underline underline-offset-2">Modules</Link>
            <Link href="/practice" className="font-semibold underline underline-offset-2">Practice</Link>
            <Link href="/report" className="font-semibold underline underline-offset-2">How to report</Link>
            <Link href="/feedback" className="font-semibold underline underline-offset-2">Feedback</Link>
          </nav>
          <p className="mx-auto mt-2 w-full max-w-2xl text-xs text-slate-500">
            PhishWise · LASU student training · Non-credit, non-accredited
          </p>
        </footer>
        <BottomNav />
      </body>
    </html>
  );
}
