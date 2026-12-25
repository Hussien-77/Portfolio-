import { TransitionLink } from "@/components/transition";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="wrap grid min-h-svh place-content-center justify-items-center gap-8">
      <h1 className="display text-9xl">404</h1>
      <Button asChild><TransitionLink href="/">Back home</TransitionLink></Button>
    </section>
  );
}
