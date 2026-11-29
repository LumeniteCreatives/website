import type { ReactNode } from "react";
import { lumeniteFonts } from "@/components/brand/fonts";

export function LumeniteTheme({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`lumenite ${lumeniteFonts} ${className}`}>{children}</div>
  );
}
