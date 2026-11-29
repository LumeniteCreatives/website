import { LumeniteButton } from "@/components/brand/LumeniteButton";
import { Sprockets } from "@/components/brand/Sprockets";
import { RSVP_HREF, MENTOR_HREF } from "@/components/encore/links";

export function ClosingCta() {
  return (
    <section className="bg-[var(--lm-white)] py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-[1.3fr_1fr]">
        <div className="rotate-[-2deg] rounded-xl bg-[var(--lm-navy)] py-3">
          <Sprockets />
          <div className="grid grid-cols-[1fr_3fr_1fr] gap-3 px-3 py-4">
            <div className="rounded-sm bg-[var(--lm-navy-soft)]" />
            <div className="lm-subtitle flex aspect-video items-center justify-center rounded-sm border-4 border-[var(--lm-cyan)] bg-[var(--lm-cream)] text-2xl md:text-3xl">
              Your film here
            </div>
            <div className="rounded-sm bg-[var(--lm-navy-soft)]" />
          </div>
          <Sprockets />
        </div>
        <div>
          <h2 className="lm-title mb-6 text-5xl md:text-6xl">
            Your story,
            <br />
            <span className="text-[var(--lm-green)]">illuminated.</span>
          </h2>
          <div className="flex flex-wrap gap-3">
            <LumeniteButton href={RSVP_HREF}>
              Register interest →
            </LumeniteButton>
            <LumeniteButton href={MENTOR_HREF} variant="secondary">
              Become a Mentor
            </LumeniteButton>
          </div>
        </div>
      </div>
    </section>
  );
}
