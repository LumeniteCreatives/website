export function Divider({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex h-1.5 overflow-hidden rounded-full ${className}`}
      aria-hidden="true"
    >
      <span className="flex-[35] bg-[var(--lm-navy-soft)]" />
      <span className="flex-[25] bg-[var(--lm-cyan)]" />
      <span className="flex-[15] bg-[var(--lm-green)]" />
      <span className="flex-[25] bg-[var(--lm-teal)]" />
    </div>
  );
}
