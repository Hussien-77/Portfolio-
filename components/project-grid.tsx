"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring } from "motion/react";
import { projects, type Project } from "@/lib/content";
import { cn } from "@/lib/utils";
import { TransitionLink } from "./transition";

function Card({ project }: { project: Project }) {
  const video = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(false);
  const soon = project.status === "soon";
  const x = useSpring(useMotionValue(0), { stiffness: 350, damping: 30 });
  const y = useSpring(useMotionValue(0), { stiffness: 350, damping: 30 });
  const base = `/images/projects/${project.slug}`;

  const point = (e: React.PointerEvent<HTMLElement>, jump = false) => {
    const box = e.currentTarget.getBoundingClientRect();
    if (jump) { x.jump(e.clientX - box.left); y.jump(e.clientY - box.top); }
    else { x.set(e.clientX - box.left); y.set(e.clientY - box.top); }
  };
  const start = () => { setActive(true); if (!soon) video.current?.play().catch(() => {}); };
  const stop = () => { setActive(false); video.current?.pause(); };

  const body = (
    <div className="relative" onPointerEnter={(e) => { point(e, true); start(); }} onPointerMove={point} onPointerLeave={stop}>
      <div className={cn("notch bg-gradient-to-br p-5 pb-0 [--n:28px] sm:p-9 sm:pb-0", project.gradient)}>
        <div className="relative aspect-[16/10] translate-y-1 overflow-hidden rounded-t-lg bg-black shadow-2xl">
          <div className={cn("absolute inset-0 transition-transform duration-700", active && !soon && "scale-[1.03]", soon && "scale-110 blur-[6px]")}>
            <Image src={`${base}/cover.webp`} alt={`${project.name} preview`} fill sizes="(min-width: 768px) 45vw, 90vw" className="object-cover" />
            {!soon && <video ref={video} src={`${base}/preview.mp4`} muted loop playsInline preload="none" className={cn("absolute inset-0 size-full object-cover transition-opacity", active ? "opacity-100" : "opacity-0")} />}
          </div>
        </div>
      </div>
      <motion.span aria-hidden style={{ x, y }} className="pointer-events-none absolute left-0 top-0 z-10 hidden pointer-fine:block">
        <span className={cn("label block -translate-x-1/2 -translate-y-1/2 rounded-full bg-white px-6 py-3 font-bold text-black transition-[opacity,scale] duration-200", active ? "scale-100 opacity-100" : "scale-50 opacity-0")}>{soon ? "Soon" : "View"}</span>
      </motion.span>
      <span className="label absolute right-3 top-3 rounded-full bg-white px-4 py-2 font-bold text-black pointer-fine:hidden">{soon ? "Soon" : "View"}</span>
    </div>
  );
  const caption = (
    <div className="mt-5 flex flex-wrap items-baseline justify-between gap-2">
      <h3 className="display text-2xl sm:text-3xl">{project.name}</h3>
      <span className="label text-muted">{project.category}</span>
    </div>
  );

  return soon ? (
    <article aria-label={`${project.name}, coming soon`}>{body}{caption}</article>
  ) : (
    <article>
      <TransitionLink href={`/works/${project.slug}`} className="block" onFocus={() => { x.jump(80); y.jump(50); start(); }} onBlur={stop}>{body}{caption}</TransitionLink>
    </article>
  );
}

export function ProjectGrid() {
  return <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">{projects.map((p) => <Card key={p.slug} project={p} />)}</div>;
}
