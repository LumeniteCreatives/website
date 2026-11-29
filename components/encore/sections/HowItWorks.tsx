import Image from "next/image";
import { SectionHeading } from "@/components/brand/SectionHeading";
import { Sprockets } from "@/components/brand/Sprockets";

const STEPS = [
  {
    img: "/assets/cards/steps/step1.JPG",
    alt: "Participants checking in",
    text: "Show up to the event!",
  },
  {
    img: "/assets/cards/steps/step2.JPG",
    alt: "A workshop in progress",
    text: "Learn from workshops.",
  },
  {
    img: "/assets/cards/steps/step3.jpg",
    alt: "A team filming a scene",
    text: "Make your own film.",
  },
  {
    img: "/assets/cards/steps/step4.JPG",
    alt: "The closing screening",
    text: "Win prizes!",
    note: "Every film is shown at the closing screening.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 bg-[var(--lm-white)] py-20"
    >
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading intro="Four steps from showing up to winning prizes.">
          How it
          <br />
          works
        </SectionHeading>
      </div>

      {/* film strip */}
      <div className="bg-[var(--lm-navy)] py-3 text-[var(--lm-cream)]">
        <Sprockets />
        <ol className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-6 py-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <li key={step.text} className="flex flex-col gap-3">
              <div className="relative aspect-[4/3] overflow-hidden rounded-md border-4 border-[var(--lm-cyan)]">
                <Image
                  src={step.img}
                  alt={step.alt}
                  fill
                  sizes="(min-width: 1024px) 300px, 90vw"
                  className="object-cover"
                />
              </div>
              <p className="text-xs font-bold tracking-widest text-[var(--lm-green)]">
                STEP {i + 1}
              </p>
              <p className="lm-subtitle text-xl">{step.text}</p>
              {step.note && (
                <p className="text-sm text-[var(--lm-cream)]/70">{step.note}</p>
              )}
            </li>
          ))}
        </ol>
        <Sprockets />
      </div>
    </section>
  );
}
