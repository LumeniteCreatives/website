import Image from "next/image";
import { FilmStrip } from "@/components/brand/FilmStrip";
import { SectionHeading } from "@/components/brand/SectionHeading";

const FRAME = "w-[max(240px,calc(100vw/3.6))] shrink-0";

const STEPS = [
  {
    img: "/assets/encore/steps/show_up_to_the_event.jpg",
    alt: "A participant in Limelight sunglasses outside a workshop room",
    text: "Show up to the event!",
  },
  {
    img: "/assets/encore/steps/learn_from_workshops.jpg",
    alt: "A speaker presenting a story structure workshop",
    text: "Learn from workshops.",
  },
  {
    img: "/assets/encore/steps/make_your_own_film.jpg",
    alt: "A team filming a scene with a clapperboard",
    text: "Make your own film.",
  },
  {
    img: "/assets/encore/steps/win_prizes.jpg",
    alt: "A people holding their prizes",
    text: "Win prizes!",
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
      className="scroll-mt-20 overflow-x-clip bg-[var(--lm-white)] py-20"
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
            </li>
          ))}
        </ol>
        <BlankFrame />
      </FilmStrip>
    </section>
  );
}
