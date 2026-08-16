"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/lessons", label: "Lessons" },
  { href: "/grammar", label: "Grammar" },
  { href: "/vocabulary", label: "Vocabulary" },
  { href: "/vocabulary/practice", label: "Practice" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--card)]/95 backdrop-blur supports-[backdrop-filter]:bg-[var(--card)]/80">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <span className="text-2xl">🇩🇪</span>
          <span className="text-[var(--primary)]">Altair Deutsch</span>
        </Link>
        <nav className="hidden sm:flex items-center gap-1">
          {links.map((l) => {
            const active = pathname === l.href || (l.href !== "/" && pathname.startsWith(l.href));
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  active
                    ? "bg-[var(--primary)] text-white"
                    : "text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--border)]/50"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
        <nav className="flex sm:hidden gap-2 text-sm">
          {links.slice(1, 4).map((l) => (
            <Link key={l.href} href={l.href} className="text-[var(--primary)] font-medium">
              {l.label.slice(0, 4)}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
