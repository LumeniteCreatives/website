import { LumeniteButton } from "@/components/brand/LumeniteButton";
import { SectionHeading } from "@/components/brand/SectionHeading";

const RECAP_VIDEO = "https://www.youtube.com/embed/XTeTz2PGmDA";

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

        <div className="isolate overflow-hidden rounded-2xl border-[6px] border-[var(--lm-cyan)] bg-black">
          <div className="relative aspect-video w-full">
            <iframe
              src={RECAP_VIDEO}
              title="Limelight Genesis recap: How 50 Teenagers Made Films in a Weekend"
              loading="lazy"
              allow="accelerometer; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <LumeniteButton href="/#timeline" tone="dark" variant="tertiary">
            See all the Genesis films →
          </LumeniteButton>
        </div>
      </div>
    </section>
  );
}
