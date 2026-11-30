import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "tertiary";
type Tone = "light" | "dark";

type Props = {
  href?: string;
  children: ReactNode;
  variant?: Variant;
  tone?: Tone;
  className?: string;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

const base =
  "inline-flex items-center justify-center gap-2 rounded-md px-5 py-2.5 font-bold text-sm " +
  "transition-all duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 " +
  "focus-visible:outline-[var(--lm-cyan)] disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Tone, Record<Variant, string>> = {
  light: {
    primary:
      "bg-[var(--lm-navy)] text-[var(--lm-cream)] hover:bg-[var(--lm-cyan)] hover:text-[var(--lm-navy)]",
    secondary:
      "border-2 border-[var(--lm-navy)] text-[var(--lm-navy)] hover:bg-[var(--lm-cyan)] hover:border-[var(--lm-cyan)]",
    tertiary:
      "px-0! underline underline-offset-4 decoration-[var(--lm-green)] decoration-2 hover:text-[var(--lm-green)]",
  },
  dark: {
    primary:
      "bg-[var(--lm-cyan-on-dark)] text-[var(--lm-navy)] hover:bg-[var(--lm-green-on-dark)]",
    secondary:
      "border-2 border-[var(--lm-cyan-on-dark)] text-[var(--lm-cyan-on-dark)] hover:bg-[var(--lm-cyan-on-dark)] hover:text-[var(--lm-navy)]",
    tertiary:
      "px-0! underline underline-offset-4 decoration-[var(--lm-cyan-on-dark)] decoration-2 hover:text-[var(--lm-cyan-on-dark)]",
  },
};

export function LumeniteButton({
  href,
  children,
  variant = "primary",
  tone = "light",
  className = "",
  ...rest
}: Props) {
  const classes = `${base} ${variants[tone][variant]} ${className}`;

  if (href) {
    const external = /^(https?:|mailto:)/.test(href);
    return (
      <Link
        href={href}
        className={classes}
        {...(external && !href.startsWith("mailto:")
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
