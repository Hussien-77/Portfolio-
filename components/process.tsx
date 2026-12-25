"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { process as steps } from "@/lib/content";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Process() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-step]").forEach((el, i) => {
        gsap.from(el, { opacity: 0, x: i % 2 ? 80 : -80, ease: "power3.out", duration: 1, scrollTrigger: { trigger: el, start: "top 82%" } });
      });
      gsap.from("[data-spine]", { scaleY: 0, transformOrigin: "top", ease: "none", scrollTrigger: { trigger: "ol", start: "top 70%", end: "bottom 70%", scrub: true } });
    });
  }, { scope: root });

  return (
    <section ref={root} className="wrap overflow-x-clip py-28">
      <h2 className="display mb-20 text-6xl sm:text-8xl">My Process</h2>
      <ol className="relative space-y-12 md:space-y-4">
        <span data-spine aria-hidden className="absolute inset-y-0 left-1/2 hidden w-px bg-line md:block" />
        {steps.map((step, i) => (
          <li key={step.title} data-step className={cn("md:w-[calc(50%-3rem)]", i % 2 && "md:ml-auto")}>
            <div className="notch bg-card p-8 [--n:24px]">
              <span className="display text-6xl text-muted">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="display mt-6 text-3xl">{step.title}</h3>
              <p className="body-copy mt-4">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
