import type { ReactNode } from "react";
import { cn } from "~/lib/utils";

type Tone = "primary" | "white" | "gray";

const tones: Record<Tone, string> = {
  primary: "border-primary bg-primary text-black",
  white: "border-white/60 text-white",
  gray: "border-line bg-gray-op text-white/80",
};

export function Badge({ tone = "gray", children }: { tone?: Tone; children: ReactNode }) {
  return (
    <span className={cn("shrink-0 border px-2 py-0.5 text-xs font-medium whitespace-nowrap", tones[tone])}>
      {children}
    </span>
  );
}
