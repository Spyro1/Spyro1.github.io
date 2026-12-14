import type { ReactNode } from "react";
import { cn } from "~/lib/utils";

type CardProps = {
  title: ReactNode;
  children: ReactNode;
  className?: string;
};

/** Dark box with an uppercase title row and an amber marker. */
export function Card({ title, children, className }: CardProps) {
  return (
    <div className={cn("border border-line bg-surface transition-colors hover:border-primary/60", className)}>
      <div className="flex items-center gap-2 border-b border-line px-4 py-3 text-sm font-semibold tracking-wide uppercase">
        <span className="square-marker" aria-hidden="true" />
        {title}
      </div>
      <div className="p-4 text-gray">{children}</div>
    </div>
  );
}
