import { TechIcon } from "./tech-icon";

export function Marquee({ items, colored = false, reverse = false }: { items: string[]; colored?: boolean; reverse?: boolean }) {
  return (
    <div className="overflow-hidden border-y border-line py-8 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
      <div className="flex w-max animate-marquee" style={reverse ? { animationDirection: "reverse" } : undefined}>
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0">
            {/* repeated so one copy is always wider than the screen */}
            {[...items, ...items].map((name, i) => (
              <li key={i} className={`flex items-center gap-3 px-9 ${colored ? "text-fg" : "text-muted"}`}>
                <TechIcon name={name} colored={colored} />
                <span className="label whitespace-nowrap">{name}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
