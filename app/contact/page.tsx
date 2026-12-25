import type { Metadata } from "next";
import { profile } from "@/lib/content";
import { CopyText } from "@/components/copy-text";
import { LinkButton } from "@/components/link-button";
import { Reveal } from "@/components/reveal";
import { TechIcon } from "@/components/tech-icon";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  const links = [
    { name: "GitHub", href: profile.links.github },
    { name: "X", href: profile.links.x },
    { name: "LinkedIn", href: profile.links.linkedin },
    { name: "Gmail", label: "Email", href: `mailto:${profile.email}` },
  ];
  const live = links.filter((l) => l.href && !l.href.startsWith("mailto:"));

  return (
    <div className="wrap pt-28">
      <section className="grid items-center gap-12 lg:grid-cols-[1.3fr_1fr]">
        <Reveal>
          <h1 className="display text-7xl sm:text-9xl">Ring a<br />Bell!</h1>
          <p className="body-copy mt-8 max-w-md">Have data that needs cleaning, modeling or a dashboard? Let&apos;s talk about it.</p>
          <ul className="mt-10 flex flex-wrap gap-3">
            {links.map((l) => (
              <li key={l.name}>
                <LinkButton href={l.href} variant="outline" className="rounded-full [clip-path:none] !bg-transparent border border-line before:hidden">
                  <TechIcon name={l.name} colored={false} className="size-4" />{l.label ?? l.name}
                </LinkButton>
              </li>
            ))}
          </ul>
        </Reveal>
        <div className="notch mx-auto aspect-[9/14] max-h-[80svh] w-full max-w-md overflow-hidden [--n:32px]">
          <video src="/video/city.mp4" poster="/images/city.png" autoPlay muted loop playsInline className="size-full object-cover [image-rendering:pixelated]" aria-label="Pixel art of a neon city at night" />
        </div>
      </section>

      <section className="mt-24 grid gap-10 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h2 className="display mb-4 text-2xl">Follow me</h2>
          {live.length ? (
            <ul className="space-y-2">{live.map((l) => <li key={l.name}><a className="label hover:underline" href={l.href} target="_blank" rel="noreferrer">{l.name}</a></li>)}</ul>
          ) : (
            <p className="label text-muted">Links coming soon</p>
          )}
        </div>
        <div><h2 className="display mb-4 text-2xl">Location</h2><p className="label">{profile.location}</p></div>
        <div><h2 className="display mb-4 text-2xl">Phone</h2><CopyText value={profile.phone} /></div>
        <div><h2 className="display mb-4 text-2xl">Email</h2><CopyText value={profile.email} /></div>
      </section>
    </div>
  );
}
