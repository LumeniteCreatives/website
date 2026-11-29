import Image from "next/image";
import { Countdown } from "@/components/encore/Countdown";
import { LumeniteButton } from "@/components/brand/LumeniteButton";
import { SponsorButton } from "@/components/encore/SponsorButton";
import { RSVP_HREF, MENTOR_HREF } from "@/components/encore/links";

const DETAILS = [
  "6 and 7 Feb 2027",
  "SAE University College, Sydney",
  "Ages 13 to 18, free",
];

export function EncoreHero() {
  return (
    <section className="lm-dots relative overflow-hidden bg-[var(--lm-white)]">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-16 pt-32 md:grid-cols-2 md:pb-24 md:pt-40">
        <div className="flex min-w-0 flex-col gap-6">
          <p className="text-sm text-[var(--lm-navy)]/60">
            {DETAILS.map((detail, i) => (
              <span key={detail}>
                {i > 0 && (
                  <span
                    aria-hidden="true"
                    className="mx-2 text-[var(--lm-navy)]/40"
                  >
                    /
                  </span>
                )}
                {detail}
              </span>
            ))}
          </p>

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
            <LumeniteButton
              href={MENTOR_HREF}
              variant="secondary"
              className="bg-[var(--lm-white)]"
            >
              Become a Mentor
            </LumeniteButton>
          </div>
          <SponsorButton variant="tertiary" className="self-start">
            Interested in sponsoring?
          </SponsorButton>

          <Countdown />
        </div>

        <div className="relative mx-auto aspect-[6/5] w-full max-w-xl">
          <div className="absolute left-0 top-0 aspect-[4/3] w-[78%] -rotate-3 overflow-hidden rounded-md shadow-[0_18px_40px_-16px_rgba(6,15,22,0.5)]">
            <Image
              src="/assets/cards/genesis/DSC01555.jpg"
              alt="A speaker presenting at Limelight Genesis"
              fill
              priority
              sizes="(min-width: 768px) 440px, 78vw"
              className="object-cover"
            />
          </div>
          <div className="absolute bottom-0 right-0 aspect-[4/3] w-[62%] rotate-3 overflow-hidden rounded-md shadow-[0_18px_40px_-16px_rgba(6,15,22,0.5)]">
            <Image
              src="/assets/cards/genesis/IMG_5710.jpg"
              alt="A team editing their film at Limelight Genesis"
              fill
              sizes="(min-width: 768px) 350px, 62vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
