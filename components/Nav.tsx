"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/services", label: "서비스" },
  { href: "/contact", label: "연락" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-sm">
      <div className="max-w-5xl mx-auto px-6 h-13 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          {/* Minari leaf mark */}
          <svg width="18" height="20" viewBox="0 0 18 20" fill="none">
            <path d="M9 19 C9 19 2 13 2 7 C2 3.5 5 1 9 1 C13 1 16 3.5 16 7 C16 13 9 19 9 19Z" stroke="#8bb87a" strokeWidth="1.2" fill="none"/>
            <path d="M9 19 L9 8" stroke="#8bb87a" strokeWidth="1" strokeDasharray="2 2"/>
            <path d="M9 11 C9 11 6 9 5 6" stroke="#8bb87a" strokeWidth="0.8" opacity="0.6"/>
            <path d="M9 13 C9 13 12 11 13 8" stroke="#8bb87a" strokeWidth="0.8" opacity="0.6"/>
          </svg>
          <span className="font-mono text-sm tracking-wide">
            <span className="text-[var(--green)]">dp</span><span className="text-[var(--fg3)]">-</span><span className="text-[var(--fg)]">minari</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link key={l.href} href={l.href}
              className={`text-sm transition-colors ${pathname === l.href ? "text-[var(--fg)]" : "text-[var(--fg2)] hover:text-[var(--fg)]"}`}>
              {l.label}
            </Link>
          ))}
        </div>

        <button className="md:hidden text-[var(--fg2)] text-sm" onClick={() => setOpen(!open)}>
          {open ? "✕" : "☰"}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-[var(--border)] px-6 py-4 flex flex-col gap-4 bg-[var(--bg)]">
          {links.map((l) => <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-sm text-[var(--fg2)]">{l.label}</Link>)}
        </div>
      )}
    </nav>
  );
}
