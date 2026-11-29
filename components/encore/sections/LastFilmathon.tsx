import Image from "next/image";
import { LumeniteButton } from "@/components/brand/LumeniteButton";
import { SectionHeading } from "@/components/brand/SectionHeading";
import { YOUTUBE } from "@/components/encore/links";

export function LastFilmathon() {
  return (
    <section
      id="films"
      className="scroll-mt-20 bg-[var(--lm-navy)] py-20 text-[var(--lm-cream)]"
    >
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          dark
          intro="A few months ago, we hosted a smaller version of Encore called Limelight Genesis (we were called Limelight Creatives back then). Teams worked together to make 14 films in a single weekend. Check them out!"
        >
          Our last
          <br />
          <span className="text-[var(--lm-green)]">film-a-thon</span>
        </SectionHeading>

        <a
          href={YOUTUBE}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Play the Genesis recap video"
          className="group relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-2xl border-[6px] border-[var(--lm-cyan)]"
        >
          <Image
            src="/assets/cards/genesis/Timeline 1_01_00_47_07.jpg"
            alt=""
            fill
            sizes="(min-width: 1280px) 1200px, 95vw"
            className="object-cover opacity-70 transition-opacity group-hover:opacity-90"
          />
          <span className="relative flex flex-col items-center gap-4">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[var(--lm-cyan)] text-[var(--lm-navy)] transition-transform group-hover:scale-110">
              <svg
                viewBox="0 0 24 24"
                width="32"
                height="32"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M8 5.5v13l11-6.5z" />
              </svg>
            </span>
            <span className="lm-subtitle px-6 text-center text-xl md:text-2xl">
              Recap: How 50 Teenagers Made Films in a Weekend
            </span>
          </span>
        </a>

        <div className="mt-6 flex justify-end">
          <LumeniteButton href="/#timeline" tone="dark" variant="tertiary">
            See all the Genesis films →
          </LumeniteButton>
        </div>
      </div>
    </section>
  );
}
