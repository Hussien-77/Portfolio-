import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { projects } from "@/lib/content";
import { LinkButton } from "@/components/link-button";
import { Reveal } from "@/components/reveal";
import { TechIcon } from "@/components/tech-icon";
import { TransitionLink } from "@/components/transition";
import { Button } from "@/components/ui/button";

type Props = { params: Promise<{ slug: string }> };
const find = (slug: string) => projects.find((p) => p.slug === slug && p.status === "done");

export const dynamicParams = false;
export const generateStaticParams = () => projects.filter((p) => p.status === "done").map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = find((await params).slug);
  return { title: project?.name, description: project?.description };
}

export default async function ProjectPage({ params }: Props) {
  const project = find((await params).slug);
  if (!project) notFound();
  const base = `/images/projects/${project.slug}`;

  return (
    <article className="wrap pt-28">
      <Button asChild variant="outline" size="sm"><TransitionLink href="/works">← Return</TransitionLink></Button>

      <header className="notch relative mt-6 flex min-h-[75svh] items-end overflow-hidden bg-black text-white [--n:32px]">
        <Image src={`${base}/cover.webp`} alt="" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/10" />
        <div className="relative w-full p-6 sm:p-12">
          <h1 className="display max-w-4xl text-4xl sm:text-7xl">{project.name}</h1>
          <p className="label mt-5 max-w-xl leading-loose text-white/70">{project.description}</p>
          <div className="mt-8 flex flex-wrap gap-3 [--bg:#000] [--card:#1a1a1a] [--fg:#fff] [--line:#666]">
            <LinkButton href={project.demo}>Live Demo</LinkButton>
            <LinkButton href={project.code} variant="outline">View Code</LinkButton>
          </div>
        </div>
      </header>

      <Reveal className="py-24">
        <h2 className="display mb-8 text-4xl sm:text-5xl">Technologies Used</h2>
        <ul className="flex flex-wrap gap-3">
          {project.tech.map((name) => (
            <li key={name} className="notch label flex items-center gap-3 bg-card px-5 py-3 [--n:9px]"><TechIcon name={name} className="size-4" />{name}</li>
          ))}
        </ul>
      </Reveal>

      <section>
        <h2 className="display mb-8 text-4xl sm:text-5xl">Project Gallery</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {[`${base}/1.webp`, `${base}/2.webp`].map((src, i) => (
            <Reveal key={src} delay={i * 0.1}><Image src={src} alt={`${project.name} diagram ${i + 1}`} width={1280} height={800} sizes="(min-width: 768px) 45vw, 90vw" className="notch w-full" /></Reveal>
          ))}
          <Reveal><video src={`${base}/preview.mp4`} poster={`${base}/cover.webp`} autoPlay muted loop playsInline controls className="notch w-full" aria-label={`${project.name} animated preview`} /></Reveal>
          <Reveal delay={0.1}><Image src={`${base}/cover.webp`} alt={`${project.name} overview`} width={1280} height={800} sizes="(min-width: 768px) 45vw, 90vw" className="notch w-full" /></Reveal>
        </div>
      </section>

      <Reveal className="grid gap-8 pt-24 md:grid-cols-2">
        <h2 className="display text-4xl sm:text-5xl">About This Project</h2>
        <div className="space-y-5">{project.about.map((p) => <p key={p} className="body-copy">{p}</p>)}</div>
      </Reveal>
    </article>
  );
}
