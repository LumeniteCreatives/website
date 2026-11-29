import Image from "next/image";
import { SectionHeading } from "@/components/brand/SectionHeading";

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 bg-[var(--lm-cream)] py-20"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-[1.4fr_1fr]">
        <div>
          <SectionHeading>
            What is
            <br />
            Lumenite <span className="text-[var(--lm-green)]">Encore</span>?
          </SectionHeading>

          <article className="max-w-xl -rotate-1 rounded-md border border-[var(--lm-navy)]/10 bg-[var(--lm-white)] p-8 shadow-[0_12px_30px_-12px_rgba(6,15,22,0.35)]">
            <p className="lm-subtitle mb-4 text-xl">
              Dear filmmakers of the future,
            </p>
            <div className="flex flex-col gap-4 leading-relaxed">
              <p>
                This February, we&apos;re bringing together 200 young creatives
                to Sydney for Lumenite Encore, a free weekend film-a-thon where
                teams of five have one weekend to dream up, film and edit their
                ideas into original short films.
              </p>
              <p>
                Never made a film before? That&apos;s okay! With workshops,
                mentors and plenty of guidance throughout the weekend,
                you&apos;ll have all the support that you need to get started
                and make something you&apos;re proud of.
              </p>
              <p>
                Join us on 6–7 February at SAE University College, Sydney, for a
                weekend of creating, storytelling, and meeting new people. This
                event could be a chance to step outside your comfort zone, learn
                something new, network with like-minded teens and see what you
                can achieve in just one weekend.
              </p>
            </div>
            <p className="mt-6">All the best,</p>
            <p className="lm-subtitle text-lg">The Lumenite Team</p>
          </article>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-2xl border-[6px] border-[var(--lm-cyan)] bg-[var(--lm-navy)]">
          <Image
            src="/assets/cards/genesis/IMG_5800.jpg"
            alt="Teens at Limelight Genesis"
            fill
            sizes="(min-width: 768px) 380px, 90vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
