"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Moon, Sun } from "lucide-react";
import { profile } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { TransitionLink } from "./transition";
import { lockScroll } from "./smooth-scroll";

const nav = [{ href: "/", label: "Home" }, { href: "/works", label: "Works" }, { href: "/contact", label: "Contact" }];

function Clock() {
  const [time, setTime] = useState("--:--:--");
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", { timeZone: profile.timeZone, hour: "2-digit", minute: "2-digit", second: "2-digit" });
    const tick = () => setTime(format.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return <span className="label tabular-nums">{profile.city} {time}</span>;
}

function ThemeToggle() {
  const toggle = () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
  };
  return (
    <button onClick={toggle} aria-label="Toggle light and dark theme" className="grid size-9 cursor-pointer place-items-center rounded-full border border-line">
      <Sun className="size-4 [[data-theme=light]_&]:hidden" />
      <Moon className="hidden size-4 [[data-theme=light]_&]:block" />
    </button>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    lockScroll(open);
    const main = document.getElementById("content");
    if (main) main.inert = open;
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open]);

  return (
    <>
      <div className="fixed left-4 top-4 z-50 flex items-center gap-4 rounded-full bg-bg/60 py-1 pl-4 pr-1 backdrop-blur md:left-8 md:top-6">
        <Clock />
        <ThemeToggle />
      </div>
      <Button size="sm" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="site-menu" className="fixed right-4 top-4 z-50 min-w-28 !bg-white !text-black ring-0 md:right-8 md:top-6">
        {open ? "Close" : "Menu"}
      </Button>
      <AnimatePresence>
        {open && (
          <>
            <motion.div key="shade" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} className="fixed inset-0 z-40 bg-black/60 backdrop-blur-md" />
            <motion.nav key="panel" id="site-menu" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }} className="fixed inset-y-0 right-0 z-40 flex w-full max-w-md flex-col justify-center border-l border-line bg-bg px-10">
              <ul className="group/list space-y-4">
                {nav.map((item, i) => (
                  <li key={item.href}>
                    <TransitionLink href={item.href} onClick={() => setOpen(false)} aria-current={pathname === item.href ? "page" : undefined} className={cn("display flex items-baseline gap-4 text-5xl text-muted transition-colors hover:!text-fg focus-visible:text-fg", pathname === item.href && "text-fg group-hover/list:text-muted")}>
                      <span className="text-2xl">+</span>{item.label}
                      <span className="label ml-auto">{String(i + 1).padStart(2, "0")}</span>
                    </TransitionLink>
                  </li>
                ))}
              </ul>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
