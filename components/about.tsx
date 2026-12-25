import { about, experience, experienceSummary, profile } from "@/lib/content";
import { Reveal } from "./reveal";

export function About() {
  const badge = `${profile.title} · ${profile.city} · Open to work · `.toUpperCase();
  return (
    <section className="wrap grid gap-16 py-28 lg:grid-cols-2 lg:py-44">
      <Reveal>
        <h2 className="display text-6xl sm:text-7xl xl:text-8xl">I am a<br />{profile.title}</h2>
        <div className="relative mt-12 size-36">
          <svg viewBox="0 0 100 100" className="size-full animate-spin-slow fill-fg" aria-hidden>
            <defs><path id="ring" d="M50 50m-39 0a39 39 0 1 1 78 0a39 39 0 1 1-78 0" /></defs>
            <text style={{ fontSize: 7.4, fontFamily: "var(--font-mono)" }}><textPath href="#ring" textLength="243">{badge}</textPath></text>
          </svg>
          <span className="absolute inset-0 grid place-items-center text-2xl" aria-hidden>↘</span>
        </div>
      </Reveal>
      <div className="space-y-14">
        <Reveal>
          <h3 className="label mb-4">About me</h3>
          <p className="body-copy">{about}</p>
        </Reveal>
        <Reveal>
          <h3 className="label mb-4">Skills &amp; experience</h3>
          <p className="body-copy">{experienceSummary}</p>
          <ul className="mt-8">
            {experience.map((job) => (
              <li key={job.org} className="border-t border-line py-5">
                <p className="label">{job.role}</p>
                <p className="label mt-1 text-muted">{job.org} · {job.period}</p>
                <p className="body-copy mt-3">{job.note}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
