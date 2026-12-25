"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { profile } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Hero() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-line]", { yPercent: 105, duration: 1.1, ease: "power4.out", stagger: 0.12 });
      gsap.fromTo("[data-video]", { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger: { trigger: "[data-hero]", start: "top top", end: "bottom top", scrub: true } });
      gsap.to("[data-name]", { yPercent: -18, opacity: 0.2, ease: "none", scrollTrigger: { trigger: "[data-hero]", start: "top top", end: "bottom top", scrub: true } });
    });
  }, { scope: root });

  return (
    <div ref={root} className="relative">
      {/* the video stays pinned while the hero scrolls away above it */}
      <div className="sticky top-0 h-svh overflow-hidden bg-black">
        <video data-video className="size-full object-cover" src="/video/hero.mp4" poster="/video/hero-poster.webp" autoPlay muted loop playsInline preload="auto" aria-label="Illustration of a city street at sunset with an elevated train" />
      </div>
      <section data-hero className="relative z-10 -mt-[100svh] flex h-svh flex-col overflow-hidden bg-bg">
        <div className="spotlight" aria-hidden />
        <div data-name className="wrap relative flex flex-1 flex-col items-center justify-center text-center">
          <p className="label mb-8 flex items-center gap-3 text-muted">
            <span className="relative flex size-2.5 shrink-0"><span className="absolute inline-flex size-full animate-ping rounded-full bg-blue-500 opacity-70" /><span className="relative size-2.5 rounded-full bg-blue-500" /></span>
            Available for freelance and full-time positions
          </p>
          <h1 className="display text-[21vw] sm:text-[18vw] xl:text-[15rem]">
            {[profile.firstName, profile.lastName].map((line) => (
              <span key={line} className="block overflow-hidden"><span data-line className="block">{line}</span></span>
            ))}
          </h1>
        </div>
        <div className="wrap label relative flex flex-wrap justify-between gap-2 pb-8">
          <span>Based in {profile.city}</span>
          <span>{profile.title}</span>
        </div>
      </section>
      <div className="h-svh" />
    </div>
  );
}
