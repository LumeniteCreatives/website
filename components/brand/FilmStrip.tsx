"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Sprockets } from "@/components/brand/Sprockets";

const SCROLL_PER_PX = 2.5;

export function FilmStrip({
  children,
  header,
}: {
  children: ReactNode;
  header?: ReactNode;
}) {
  const track = useRef<HTMLDivElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const reel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const trackEl = track.current;
    const pinEl = pin.current;
    const view = viewport.current;
    const strip = reel.current;
    if (!trackEl || !pinEl || !view || !strip) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let travel = 0;

    const measure = () => {
      travel = Math.max(0, strip.scrollWidth - view.clientWidth);
      const height = pinEl.offsetHeight;
      trackEl.style.height = `${height + travel * SCROLL_PER_PX}px`;
      pinEl.style.top = `${Math.max(0, (window.innerHeight - height) / 2)}px`;
    };

    const update = () => {
      frame = 0;
      const pinnedAt = parseFloat(pinEl.style.top) || 0;
      const scrolled = pinnedAt - trackEl.getBoundingClientRect().top;
      const progress = travel
        ? Math.min(1, Math.max(0, scrolled / (travel * SCROLL_PER_PX)))
        : 0;
      strip.style.transform = `translateX(${-progress * travel}px)`;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onResize = () => {
      measure();
      onScroll();
    };

    measure();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div ref={track}>
      <div ref={pin} className="sticky motion-reduce:static">
        {header}
        <div
          ref={viewport}
          className="-mx-16 -rotate-[1.2deg] overflow-hidden motion-reduce:overflow-x-auto"
        >
          <div
            ref={reel}
            className="flex w-max flex-col bg-[var(--lm-navy)] px-6 py-2 text-[var(--lm-cream)] will-change-transform"
          >
            <Sprockets />
            <div className="flex gap-5 py-6">{children}</div>
            <Sprockets />
          </div>
        </div>
      </div>
    </div>
  );
}
