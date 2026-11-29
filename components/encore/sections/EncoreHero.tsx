import { Countdown } from "@/components/encore/Countdown";
import { LumeniteButton } from "@/components/brand/LumeniteButton";
import { Tag } from "@/components/brand/Tag";
import { Polaroid } from "@/components/brand/Polaroid";
import { SponsorButton } from "@/components/encore/SponsorButton";
import { RSVP_HREF, MENTOR_HREF } from "@/components/encore/links";

export function EncoreHero() {
  return (
    <section className="lm-dots relative overflow-hidden bg-[var(--lm-white)]">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-16 pt-32 md:grid-cols-[1.2fr_1fr] md:pb-24 md:pt-40">
        <div className="flex min-w-0 flex-col gap-6">
          <div className="flex flex-wrap gap-2">
            <Tag>6–7 Feb 2027</Tag>
            <Tag tone="teal">SAE University College, Sydney</Tag>
            <Tag tone="teal">Ages 13–18 · Free</Tag>
          </div>

          <h1 className="lm-title text-6xl sm:text-7xl md:text-8xl">
            Lumenite
            <br />
            <span className="text-[var(--lm-green)]">Encore</span>
          </h1>

          <p className="max-w-md text-lg">
            Only 200 spots. Register your interest now and you&apos;ll be the
            first to know when registration opens!
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <LumeniteButton href={RSVP_HREF}>
              Register interest →
            </LumeniteButton>
            <LumeniteButton href={MENTOR_HREF} variant="secondary">
              Become a Mentor
            </LumeniteButton>
          </div>
          <SponsorButton variant="tertiary" className="self-start">
            Interested in sponsoring?
          </SponsorButton>

          <Countdown />
        </div>

        <div className="relative mx-auto flex h-[22rem] w-full max-w-md items-center justify-center">
          <Polaroid
            src="/assets/cards/genesis/DSC01555.jpg"
            alt="Teens filming at Limelight Genesis"
            caption="Genesis"
            rotate={-7}
            className="absolute left-0 top-4 w-56"
          />
          <Polaroid
            src="/assets/cards/genesis/IMG_5710.jpg"
            alt="A team working on their film"
            caption="Lights, camera…"
            rotate={6}
            className="absolute bottom-0 right-0 w-56"
          />
        </div>
      </div>
    </section>
  );
}
