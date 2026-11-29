import { LumeniteButton } from "@/components/brand/LumeniteButton";
import { Divider } from "@/components/brand/Divider";
import { SPONSOR_HREF, PROSPECTUS_HREF } from "@/components/encore/links";

export function Sponsors() {
  return (
    <section id="sponsors" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="lm-title text-5xl md:text-6xl">
              Put your name
              <br />
              in <span className="text-[var(--lm-green)]">lights</span>
            </h2>
            <Divider className="mt-4 w-48" />
            <p className="mt-6">
              Encore is free for every teenager who comes, and our sponsors make
              that possible. Back 200+ young filmmakers aged 13–18 for one
              weekend, and get seen by them and our community.
            </p>
          </div>
          <LumeniteButton href={SPONSOR_HREF}>
            Become a sponsor →
          </LumeniteButton>
        </div>

        <a
          href={SPONSOR_HREF}
          className="lm-subtitle mb-4 flex h-40 items-center justify-center rounded-xl border-2 border-dashed border-[var(--lm-navy)]/40 text-3xl transition-colors hover:border-[var(--lm-cyan)] hover:bg-[var(--lm-cyan)]/10"
        >
          Your logo here?
        </a>
        <div
          className="mb-4 grid grid-cols-2 gap-4 md:grid-cols-4"
          aria-hidden="true"
        >
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-24 rounded-xl border-2 border-dashed border-[var(--lm-navy)]/25"
            />
          ))}
        </div>
        <div
          className="grid grid-cols-3 gap-4 md:grid-cols-5"
          aria-hidden="true"
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className={`h-16 rounded-xl border-2 border-dashed border-[var(--lm-navy)]/20 ${i > 2 ? "hidden md:block" : ""}`}
            />
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-8 rounded-2xl bg-[var(--lm-navy)] p-8 text-[var(--lm-cream)] md:flex-row">
          <div className="lm-subtitle flex aspect-[3/4] w-36 shrink-0 -rotate-6 items-center justify-center rounded-md border-4 border-[var(--lm-cyan)] bg-[var(--lm-cream)] p-4 text-center text-lg text-[var(--lm-navy)]">
            Encore prospectus
          </div>
          <div>
            <h3 className="lm-subtitle mb-3 text-2xl">
              Sponsorship prospectus
            </h3>
            <p className="mb-6 max-w-xl text-[var(--lm-cream)]/80">
              Everything you need to know about sponsoring Lumenite Encore, in
              one document. Ask for a copy and our sponsorship team will send it
              over with a personal note.
            </p>
            <LumeniteButton href={PROSPECTUS_HREF} tone="dark">
              Request the prospectus →
            </LumeniteButton>
          </div>
        </div>
      </div>
    </section>
  );
}
