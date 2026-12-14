import type { ReactNode } from "react";
import { cn } from "~/lib/utils";
import { Wireframe } from "./icons";

type PortraitProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Load at once and before other images (the hero photo). */
  priority?: boolean;
  className?: string;
  /** Extra content placed over the photo, such as a status tag. */
  children?: ReactNode;
};

/**
 * Cut-out photo standing in a dark panel: the head rises above the panel's top
 * edge, faint line art and an amber glow sit behind, and an amber bar closes it off.
 */
export function Portrait({ src, alt, width, height, priority, className, children }: PortraitProps) {
  return (
    <div className={cn("relative", className)}>
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-[22%] bottom-0 overflow-hidden border border-b-0 border-line bg-gradient-to-b from-white/[0.07] to-white/[0.02]"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgb(255_197_47/0.22),transparent_70%)]" />
        <Wireframe variant="polyhedron" className="absolute -top-6 -right-10 w-[110%] opacity-15" />
      </div>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        {...(priority
          ? { fetchPriority: "high" as const }
          : { loading: "lazy" as const, decoding: "async" as const })}
        className="relative h-auto w-full"
      />
      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 bg-primary" />
      {children}
    </div>
  );
}
