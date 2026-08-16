import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Altair Deutsch",
  description: "Comprehensive German language asset packed with lessons, grammar cheat-sheets, vocabulary and practice tests.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-[var(--border)] py-6 text-center text-sm text-[var(--muted)]">
          <p>Altair Deutsch – Learn German with static, offline-ready content</p>
          <p className="mt-1">All data stored on the frontend · No account needed</p>
          <p className="mt-1">Created with ❤️❤️‍🩹 by Ahmadjon · Hope you enjoy it!</p>
        </footer>
      </body>
    </html>
  );
}
