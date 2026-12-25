"use client";
import { profile } from "@/lib/content";
import { scrollToTop } from "./smooth-scroll";

export function Footer() {
  const name = `${profile.firstName} ${profile.lastName}`.toUpperCase();
  return (
    <footer className="wrap overflow-hidden pb-8 pt-24">
      <svg viewBox="0 0 1000 118" className="w-full fill-fg" role="img" aria-label={name}>
        <text x="0" y="104" textLength="1000" lengthAdjust="spacingAndGlyphs" style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 138 }}>{name}</text>
      </svg>
      <div className="label mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-muted">
        <span>© {new Date().getFullYear()} {profile.fullName}</span>
        <button onClick={() => scrollToTop()} className="label cursor-pointer hover:text-fg">Go back to top ↑</button>
      </div>
    </footer>
  );
}
