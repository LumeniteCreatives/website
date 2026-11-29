import Link from "next/link";
import type { ReactNode } from "react";
import { LumeniteButton } from "@/components/brand/LumeniteButton";
import { SectionHeading } from "@/components/brand/SectionHeading";
import { EMAIL } from "@/components/encore/links";

const PARENT_INFO: [string, ReactNode][] = [
  [
    "Adult Supervision",
    "SAE University Venue Managers, Lecturers, 18+ volunteers and university mentors will be supervising on site both days. All adults present at the event hold valid NSW Working With Children Check Certificates.",
  ],
  [
    "Event Timing",
    "The event will be running from 9am to 6pm, Saturday 6 and Sunday 7 February. The final schedule is TBC.",
  ],
  [
    "Completely free",
    "Food, workshops, mentors and prizes are all included."
  ],
  [
    "Venue and Location",
    <>
      Teams will film at SAE University College, or off-site with parental
      consent. Anyone who&apos;d rather not be filmed can tell any staff
      member or email us at{" "}
      <a
        href={`mailto:${EMAIL}`}
        className="font-bold underline decoration-[var(--lm-cyan)] decoration-2 underline-offset-4"
      >
        {EMAIL}
      </a>
      .
    </>,
  ],
];

export function ForParents() {
  return (
    <section
      id="parents"
      className="scroll-mt-20 bg-[var(--lm-white)] py-20"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1fr_2fr]">
        <div>
          <SectionHeading>
            For
            <br />
            parents
          </SectionHeading>
          <p className="mb-6 max-w-xs">
            Lumenite is run by teenagers, with adults supervising the whole
            weekend.
          </p>
          <LumeniteButton href="/policies/Lumenite Encore Parents Guide.pdf">
            Read the parents&apos; guide →
          </LumeniteButton>
        </div>

        <div>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {PARENT_INFO.map(([term, desc]) => (
              <div
                key={term}
                className="border-t border-[var(--lm-navy)]/20 pt-4"
              >
                <dt className="mb-2 font-bold">{term}</dt>
                <dd className="text-sm leading-relaxed text-[var(--lm-navy)]/80">
                  {desc}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-left text-sm">
            Read our{" "}
            <Link
              href="/code-of-conduct"
              className="font-bold underline decoration-[var(--lm-cyan)] decoration-2 underline-offset-4"
            >
              Code of Conduct
            </Link>
            ,{" "}
            <Link
              href="/safeguarding-policy"
              className="font-bold underline decoration-[var(--lm-cyan)] decoration-2 underline-offset-4"
            >
              Safeguarding Policy
            </Link>{" "}
            and{" "}
            <Link
              href="/privacy"
              className="font-bold underline decoration-[var(--lm-cyan)] decoration-2 underline-offset-4"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
