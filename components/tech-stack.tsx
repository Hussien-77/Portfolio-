"use client";
import { stack } from "@/lib/content";
import { icons } from "@/lib/icons";
import { Marquee } from "./marquee";
import { TechIcon } from "./tech-icon";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

export function TechStack() {
  const groups = Object.keys(stack);
  const logos = Object.values(stack).flat().filter((n) => icons[n]);
  return (
    <section className="py-28">
      <h2 className="display wrap mb-14 text-center text-6xl sm:text-8xl">Tech Stack</h2>
      <Marquee items={logos} colored reverse />
      <Tabs defaultValue={groups[0]} className="wrap mt-14">
        <TabsList aria-label="Technology categories">{groups.map((g) => <TabsTrigger key={g} value={g}>{g}</TabsTrigger>)}</TabsList>
        {groups.map((g) => (
          <TabsContent key={g} value={g} className="mt-10">
            <ul className="mx-auto flex max-w-4xl flex-wrap justify-center gap-3">
              {stack[g].map((name) => (
                <li key={name} className="notch flex aspect-square w-[calc(50%-.375rem)] flex-col items-center justify-center gap-4 bg-card p-3 text-center sm:w-36">
                  <TechIcon name={name} className="size-10" />
                  <span className="label text-muted">{name}</span>
                </li>
              ))}
            </ul>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}
