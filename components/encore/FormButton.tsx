"use client";

import { useState, type ComponentProps, type ReactNode } from "react";
import { FilloutPopupEmbed } from "@fillout/react";
import { LumeniteButton } from "@/components/brand/LumeniteButton";
import { FORMS } from "@/components/encore/links";

type Props = {
  form: keyof typeof FORMS;
  children: ReactNode;
  unstyled?: boolean;
} & Omit<
  ComponentProps<typeof LumeniteButton>,
  "href" | "onClick" | "children"
>;

export function FormButton({
  form,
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
      <FilloutPopupEmbed
        filloutId={FORMS[form]}
        isOpen={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
