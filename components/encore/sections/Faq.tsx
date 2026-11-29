import Image from "next/image";
import { SectionHeading } from "@/components/brand/SectionHeading";
import { EMAIL } from "@/components/encore/links";

const FAQ = [
  [
    "What is Lumenite Encore?",
    "Lumenite Encore is a weekend-long Film-A-Thon run by teenagers, for teenagers. At Encore, students will storyboard, film and edit their own short film within the span of a weekend.",
  ],
  [
    "When is it?",
    "Encore will take place on the 6th and 7th of February, 2027.",
  ],
  [
    "Where is it?",
    "Although the opening/closing ceremony location is yet to be confirmed, the main event and filming will take place at SAE University College Sydney.",
  ],
  ["Who can attend?", "Any teenager, aged 13–18."],
  [
    "Do I need film-making experience?",
    "Encore is designed to be completely beginner-friendly, and workshops will run throughout the weekend to expand your skills.",
  ],
  ["What does it cost?", "Nothing! Lumenite Encore is completely free."],
  [
    "How big are the teams?",
    "Teams will be in groups of 5, any other sized groups should be reviewed.",
  ],
  [
    "What do I need to bring?",
    "Bring your own phone/camera, a device to edit with, and any other gear you may have. Otherwise, shared gear will be provided.",
  ],
  [
    "Will there be adult supervision?",
    "There will be venue supervisors, 18+ volunteers and mentors on site both days.",
  ],
] as const;

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 bg-[var(--lm-white)] py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1fr_2fr]">
        <div>
          <SectionHeading>FAQ</SectionHeading>
          <div className="relative mb-6 aspect-[4/3] max-w-xs overflow-hidden rounded-2xl border-[6px] border-[var(--lm-cyan)]">
            <Image
              src="/assets/cards/genesis/IMG_5868.jpg"
              alt="Participants at Limelight Genesis"
              fill
              sizes="320px"
              className="object-cover"
            />
          </div>
          <p className="text-sm">
            Can&apos;t find what you&apos;re looking for?
            <br />
            <a
              href={`mailto:${EMAIL}`}
              className="font-bold underline decoration-[var(--lm-cyan)] decoration-2 underline-offset-4"
            >
              Contact us
            </a>
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {FAQ.map(([q, a], i) => (
            <details
              key={q}
              open={i === 0}
              className="rounded-xl border-2 border-[var(--lm-navy)]/10 bg-[var(--lm-cream)] px-5 py-4 open:border-[var(--lm-cyan)]"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 font-bold">
                {q}
                <span
                  className="lm-faq-icon text-xl transition-transform"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-[var(--lm-navy)]/80">
                {a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
