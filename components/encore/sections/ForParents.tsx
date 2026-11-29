import Link from "next/link";
import { LumeniteButton } from "@/components/brand/LumeniteButton";
import { SectionHeading } from "@/components/brand/SectionHeading";

const PARENT_INFO = [
  [
    "Supervised all weekend",
    "Venue supervisors, 18+ volunteers and mentors are on site both days. All adult mentors hold a valid NSW Working With Children Check.",
  ],
  [
    "Times",
    "9am to 6pm, Saturday 6 and Sunday 7 February, at SAE University College, Sydney.",
  ],
  ["Completely free", "Food, workshops, mentors and prizes are all included."],
  [
    "Filming and photos",
    "Teams film at SAE, or off-site only with a waiver signed by a parent. Anyone who'd rather not be filmed can tell any staff member.",
  ],
] as const;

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
          {/* todo: add in parents guide */}
          <LumeniteButton href="/safeguarding-policy">
            Read the parents&apos; guide →
          </LumeniteButton>
        </div>

        <div>
          <dl className="grid gap-4 sm:grid-cols-2">
            {PARENT_INFO.map(([term, desc]) => (
              <div
                key={term}
                className="rounded-xl border-l-4 border-[var(--lm-green)] bg-[var(--lm-white)] p-6"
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
