import type { Metadata } from "next";
import { ProjectGrid } from "@/components/project-grid";

export const metadata: Metadata = { title: "Works" };

export default function Works() {
  return (
    <section className="wrap min-h-svh pt-36">
      <h1 className="display text-6xl sm:text-8xl xl:text-9xl">Selected<br />Projects</h1>
      <p className="body-copy mb-16 mt-8 max-w-md">Data engineering, business intelligence and data processing projects. Some are still being built.</p>
      <ProjectGrid />
    </section>
  );
}
