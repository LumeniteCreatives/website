"use client";

import { useEffect, useState } from "react";

// 09:00 SAT 6 FEB 2027 SYD (AEDT UTC+11)
const START = Date.parse("2027-02-06T09:00:00+11:00");

function remaining(now: number) {
  const diff = Math.max(0, START - now);
  const mins = Math.floor(diff / 60_000);
  return {
    days: Math.floor(mins / 1440),
    hours: Math.floor((mins % 1440) / 60),
    mins: mins % 60,
  };
}

export function Countdown() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    const first = window.setTimeout(tick, 0);
    const id = window.setInterval(tick, 30_000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, []);

  const r = now === null ? null : remaining(now);
  const cells: [string, number | undefined][] = [
    ["days", r?.days],
    ["hours", r?.hours],
    ["mins", r?.mins],
  ];

  return (
    <div>
      <p className="mb-2 text-sm font-bold">Encore starts in</p>
      <dl className="flex gap-3">
        {cells.map(([label, value]) => (
          <div
            key={label}
            className="flex w-20 flex-col items-center rounded-xl border-2 border-[var(--lm-navy)] bg-[var(--lm-white)] py-2"
          >
            <dd className="lm-subtitle text-3xl tabular-nums">
              {value === undefined ? "--" : String(value).padStart(2, "0")}
            </dd>
            <dt className="text-xs">{label}</dt>
          </div>
        ))}
      </dl>
    </div>
  );
}
