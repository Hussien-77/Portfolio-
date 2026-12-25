import { Button } from "./ui/button";

/** External link; renders disabled with "soon" while the URL is empty. */
export function LinkButton({ href, children, variant, className }: { href: string; children: React.ReactNode; variant?: "default" | "outline"; className?: string }) {
  if (!href) return <Button variant={variant} className={className} aria-disabled="true" title="Link coming soon">{children} · soon</Button>;
  const external = href.startsWith("http");
  return (
    <Button asChild variant={variant} className={className}>
      <a href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>{children}</a>
    </Button>
  );
}
