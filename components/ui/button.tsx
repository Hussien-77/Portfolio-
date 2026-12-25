import * as React from "react";
import { Slot } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "notch inline-flex items-center justify-center gap-2 label font-bold cursor-pointer transition-colors aria-disabled:opacity-40 aria-disabled:cursor-not-allowed",
  {
    variants: {
      variant: { default: "bg-fg text-bg hover:bg-fg/80", outline: "notch-outline text-fg" },
      size: { default: "h-12 px-7", sm: "h-10 px-5" },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

export function Button({ className, variant, size, asChild = false, ...props }: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button";
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
