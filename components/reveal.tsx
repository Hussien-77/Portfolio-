"use client";
import { motion } from "motion/react";

export function Reveal({ children, className, x = 0, delay = 0 }: { children: React.ReactNode; className?: string; x?: number; delay?: number }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 40, x }} whileInView={{ opacity: 1, y: 0, x: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}
