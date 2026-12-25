"use client";
import { useRef, useState } from "react";

export function CopyText({ value }: { value: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const copy = async () => {
    try { await navigator.clipboard.writeText(value); setState("copied"); }
    catch { setState("failed"); }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 1800);
  };
  return (
    <button onClick={copy} className="group block max-w-full cursor-pointer text-left">
      <span className="label block break-all">{value}</span>
      <span aria-live="polite" className={`label mt-2 block text-muted transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 ${state === "idle" ? "opacity-0 [@media(hover:none)]:opacity-100" : "opacity-100"}`}>
        {state === "copied" ? "Copied ✓" : state === "failed" ? "Select and copy manually" : "Click to copy"}
      </span>
    </button>
  );
}
