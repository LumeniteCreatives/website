import Image from "next/image";
import { FilmStrip } from "@/components/brand/FilmStrip";
import { SectionHeading } from "@/components/brand/SectionHeading";

const FRAME = "w-[max(240px,calc(100vw/3.6))] shrink-0";

// todo: swap photos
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

function BlankFrame() {
  return (
    <div aria-hidden="true" className={FRAME}>
      <div className="aspect-[3/2] rounded-sm bg-[var(--lm-navy-soft)]" />
    </div>
  );
}

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 overflow-x-clip bg-[var(--lm-cream-light)] py-20"
    >
      <FilmStrip
        header={
          <div className="mx-auto max-w-7xl px-6">
            <SectionHeading>
              How it
              <br />
              works
            </SectionHeading>
          </div>
        }
      >
        <BlankFrame />
        <ol className="contents">
          {STEPS.map((step, i) => (
            <li
              key={step.text}
              className={`${FRAME} flex flex-col gap-3`}
            >
              <div className="relative aspect-[3/2] overflow-hidden rounded-sm">
                <Image
                  src={step.img}
                  alt={step.alt}
                  fill
                  sizes="(min-width: 1024px) 28vw, 240px"
                  className="object-cover"
                />
              </div>
              <p className="text-xs font-bold tracking-widest text-[var(--lm-teal)]">
                STEP {i + 1}
              </p>
              <p className="lm-subtitle text-xl">{step.text}</p>
              {step.note && (
                <p className="text-sm text-[var(--lm-cream)]/70">{step.note}</p>
              )}
            </li>
          ))}
        </ol>
        <BlankFrame />
      </FilmStrip>
    </section>
  );
}
