import { LumeniteButton } from "@/components/brand/LumeniteButton";
import { SectionHeading } from "@/components/brand/SectionHeading";
import { INSTAGRAM } from "@/components/encore/links";

export function Schedule() {
  return (
    <section
      id="schedule"
      className="scroll-mt-20 bg-[var(--lm-cream)] py-20"
    >
      <div className="mx-auto grid max-w-7xl items-start gap-10 px-6 lg:grid-cols-[1fr_2fr]">
        <div>
          <SectionHeading>Schedule</SectionHeading>
          <p className="mb-6 max-w-xs">
            Both days run 9am to 6pm. We&apos;re still locking in the rest, and
            the full schedule lands here closer to the weekend.
          </p>
          <LumeniteButton href={INSTAGRAM} variant="secondary">
            Follow @lumenitecreatives.sydney →
          </LumeniteButton>
        </div>

        <div className="relative grid gap-4 sm:grid-cols-2">
          {["Saturday 6 Feb", "Sunday 7 Feb"].map((day) => (
            <div
              key={day}
              className="rounded-xl bg-[var(--lm-white)] p-6"
              aria-hidden="true"
            >
              <p className="lm-subtitle mb-6 text-2xl">{day}</p>
              <div className="flex flex-col gap-3">
                <span className="h-3 w-full rounded-full bg-[var(--lm-navy)]/10" />
                <span className="h-3 w-4/5 rounded-full bg-[var(--lm-navy)]/10" />
                <span className="h-3 w-3/5 rounded-full bg-[var(--lm-navy)]/10" />
              </div>
            </div>
          ))}
          <p className="lm-subtitle absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-6 rounded-lg bg-[var(--lm-navy)] px-6 py-3 text-2xl text-[var(--lm-cyan)] shadow-lg">
            Coming soon
          </p>
        </div>
      </div>
    </section>
  );
}
