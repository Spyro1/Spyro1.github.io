import type { ComponentProps } from "react";
import { cn } from "~/lib/utils";

type Variant = "primary" | "secondary";

const base =
  "inline-flex items-center justify-center gap-2 border-2 px-5 py-2.5 text-sm font-semibold tracking-wide uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

const variants: Record<Variant, string> = {
  primary: "border-primary bg-primary text-black hover:bg-transparent hover:text-primary",
  secondary: "border-white/70 text-white hover:border-white hover:bg-white hover:text-black",
};

export function buttonClass(variant: Variant = "primary", className?: string) {
  return cn(base, variants[variant], className);
}

export function Button({
  variant,
  className,
  type = "button",
  ...props
}: ComponentProps<"button"> & { variant?: Variant }) {
  return <button type={type} className={buttonClass(variant, className)} {...props} />;
}

/** An `<a>` styled as a button. Opens external links in a new tab. */
export function ButtonLink({
  variant,
  className,
  href = "",
  ...props
}: ComponentProps<"a"> & { variant?: Variant }) {
  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      className={buttonClass(variant, className)}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      {...props}
    />
  );
}
