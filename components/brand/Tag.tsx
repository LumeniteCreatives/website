import type { ReactNode } from "react";

export function Tag({
  children,
  tone = "green",
}: {
  children: ReactNode;
  tone?: "green" | "teal";
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold text-[var(--lm-navy)] ${
        tone === "green" ? "bg-[var(--lm-green)]" : "bg-[var(--lm-teal)]"
      }`}
    >
      {children}
    </span>
  );
}
