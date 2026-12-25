"use client";
import { createContext, useContext, useEffect, useRef, useState, type ComponentProps, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "motion/react";
import { scrollToTop } from "./smooth-scroll";

const Ctx = createContext<(href: string) => void>(() => {});

export function TransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [leaving, setLeaving] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => setLeaving(false), [pathname]);

  const go = (href: string) => {
    clearTimeout(timer.current);
    if (href === pathname) { setLeaving(false); scrollToTop(); return; }
    setLeaving(true);
    timer.current = setTimeout(() => router.push(href, { scroll: false }), 350);
  };

  return (
    <Ctx.Provider value={go}>
      <motion.div initial={false} animate={{ opacity: leaving ? 0 : 1 }} transition={{ duration: 0.35, ease: "easeInOut" }}>
        {children}
      </motion.div>
    </Ctx.Provider>
  );
}

export const useTransitionNav = () => useContext(Ctx);

export function TransitionLink({ href, onClick, ...props }: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  const go = useTransitionNav();
  return (
    <Link
      href={href}
      {...props}
      onClick={(e: MouseEvent<HTMLAnchorElement>) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        go(href);
      }}
    />
  );
}
