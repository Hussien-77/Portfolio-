"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = dot.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;
    const x = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3" });
    const y = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3" });
    const move = (e: PointerEvent) => { el.style.opacity = "1"; x(e.clientX); y(e.clientY); };
    const leave = () => { el.style.opacity = "0"; };
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);
  return <div ref={dot} aria-hidden className="pointer-events-none fixed -left-[5px] -top-[5px] z-[100] size-2.5 rounded-full bg-white opacity-0 mix-blend-difference" />;
}
