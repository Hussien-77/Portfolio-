import { About } from "@/components/about";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { Process } from "@/components/process";
import { ProjectGrid } from "@/components/project-grid";
import { Reveal } from "@/components/reveal";
import { TechStack } from "@/components/tech-stack";
import { TransitionLink } from "@/components/transition";
import { Button } from "@/components/ui/button";

const marquee = ["Python", "MySQL", "SQL Server", "Pandas", "NumPy", "Power BI", "Docker", "Linux", "Git", "FastAPI", "PyTorch", "C++"];

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Marquee items={marquee} />
      <section className="wrap py-28">
        <div className="mb-14 flex flex-col-reverse gap-8 md:flex-row md:items-end md:justify-between">
          <p className="body-copy max-w-sm">Data warehousing, business intelligence and data processing work, from dimensional models to dashboards.</p>
          <h2 className="display text-right text-6xl sm:text-8xl">Projects</h2>
        </div>
        <ProjectGrid />
      </section>
      <TechStack />
      <Process />
      <section className="wrap py-28 text-center">
        <Reveal>
          <h2 className="display mx-auto max-w-5xl text-5xl sm:text-7xl lg:text-8xl">Ready to start your project?</h2>
          <Button asChild className="mt-12"><TransitionLink href="/contact">Contact</TransitionLink></Button>
        </Reveal>
      </section>
    </>
  );
}
