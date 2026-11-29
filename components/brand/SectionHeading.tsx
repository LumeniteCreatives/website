import type { ReactNode } from "react";
import { Divider } from "@/components/brand/Divider";

export function SectionHeading({
  children,
  intro,
  dark = false,
}: {
  children: ReactNode;
  intro?: ReactNode;
  dark?: boolean;
}) {
  return (
    <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div>
        <h2 className="lm-title text-5xl md:text-6xl">{children}</h2>
        <Divider className="mt-4 w-48" />
      </div>
      {intro && (
        <p
          className={`max-w-sm text-base ${dark ? "text-[var(--lm-cream)]/80" : "text-[var(--lm-navy)]/80"}`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
