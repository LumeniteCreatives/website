import type { ReactNode } from "react";

export function LumeniteTheme({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`lumenite ${className}`}>{children}</div>
  );
}
