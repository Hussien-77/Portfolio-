"use client";
import * as React from "react";
import { Tabs as TabsPrimitive } from "radix-ui";
import { cn } from "@/lib/utils";

export const Tabs = TabsPrimitive.Root;
export function TabsList({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.List>) {
  return <TabsPrimitive.List className={cn("flex flex-wrap justify-center gap-2", className)} {...props} />;
}
export function TabsTrigger({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return <TabsPrimitive.Trigger className={cn("notch label cursor-pointer bg-card px-5 py-3 text-muted transition-colors hover:text-fg data-[state=active]:bg-fg data-[state=active]:text-bg", className)} {...props} />;
}
export const TabsContent = TabsPrimitive.Content;
