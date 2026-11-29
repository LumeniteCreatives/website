"use client";

import { useState, type ComponentProps, type ReactNode } from "react";
import { LumeniteButton } from "@/components/brand/LumeniteButton";
import { SponsorModal } from "@/components/SponsorModal";

type Props = {
  children: ReactNode;
  unstyled?: boolean;
} & Omit<
  ComponentProps<typeof LumeniteButton>,
  "href" | "onClick" | "children"
>;

export function SponsorButton({
  children,
  unstyled = false,
  className = "",
  ...rest
}: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {unstyled ? (
        <button
          type="button"
          className={className}
          onClick={() => setOpen(true)}
        >
          {children}
        </button>
      ) : (
        <LumeniteButton
          type="button"
          className={className}
          onClick={() => setOpen(true)}
          {...rest}
        >
          {children}
        </LumeniteButton>
      )}
      {open && <SponsorModal onClose={() => setOpen(false)} />}
    </>
  );
}
