import Image from "next/image";
import Link from "next/link";
import { LumeniteButton } from "@/components/brand/LumeniteButton";
import { Divider } from "@/components/brand/Divider";
import { EMAIL, YOUTUBE, INSTAGRAM, TIKTOK } from "@/components/encore/links";

export function EncoreFooter() {
  return (
    <footer className="bg-[var(--lm-navy)] px-6 pb-8 pt-20 text-[var(--lm-cream)]">
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <Image
          src="/branding/logo.svg"
          alt=""
          width={56}
          height={56}
          className="mb-4 h-14 w-14 invert"
        />
        <p className="lm-title text-4xl">
          Lumenite <span className="text-[var(--lm-green)]">Encore</span>
        </p>
        <p className="mt-2 text-sm text-[var(--lm-cream)]/70">
          Built by teenagers, for teenagers.
        </p>
        <Divider className="mt-6 w-40" />

        <dl className="mt-12 grid grid-cols-[auto_1fr] gap-x-8 gap-y-5 text-left text-sm">
          <dt className="pt-0.5 text-right text-xs font-bold tracking-[0.2em] text-[var(--lm-cyan)]">
            PRESENTED BY
          </dt>
          <dd>Lumenite Creatives</dd>
          <dt className="pt-0.5 text-right text-xs font-bold tracking-[0.2em] text-[var(--lm-cyan)]">
            FILMED AT
          </dt>
          <dd>
            SAE University College, Sydney
            <br />
            6–7 February 2027
          </dd>
          <dt className="pt-0.5 text-right text-xs font-bold tracking-[0.2em] text-[var(--lm-cyan)]">
            STARRING
          </dt>
          <dd className="lm-subtitle text-lg text-[var(--lm-green)]">You</dd>
          <dt className="pt-0.5 text-right text-xs font-bold tracking-[0.2em] text-[var(--lm-cyan)]">
            CONTACT
          </dt>
          <dd>
            <a
              href={`mailto:${EMAIL}`}
              className="underline underline-offset-4 hover:text-[var(--lm-cyan)]"
            >
              {EMAIL}
            </a>
          </dd>
          <dt className="pt-0.5 text-right text-xs font-bold tracking-[0.2em] text-[var(--lm-cyan)]">
            FOLLOW
          </dt>
          <dd className="flex flex-col gap-1">
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-[var(--lm-cyan)]"
            >
              Instagram @_lumenitecreatives
            </a>
            <a
              href={TIKTOK}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-[var(--lm-cyan)]"
            >
              TikTok @_limelightcreatives
            </a>
            <a
              href={YOUTUBE}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-[var(--lm-cyan)]"
            >
              YouTube @LumeniteCreatives
            </a>
          </dd>
          <dt className="pt-0.5 text-right text-xs font-bold tracking-[0.2em] text-[var(--lm-cyan)]">
            THE FINE PRINT
          </dt>
          <dd className="flex flex-col gap-1">
            <Link
              href="/code-of-conduct"
              className="underline underline-offset-4 hover:text-[var(--lm-cyan)]"
            >
              Code of Conduct
            </Link>
            <Link
              href="/safeguarding-policy"
              className="underline underline-offset-4 hover:text-[var(--lm-cyan)]"
            >
              Safeguarding Policy
            </Link>
            <Link
              href="/privacy"
              className="underline underline-offset-4 hover:text-[var(--lm-cyan)]"
            >
              Privacy Policy
            </Link>
          </dd>
        </dl>

        <LumeniteButton
          href="#top"
          tone="dark"
          variant="secondary"
          className="mt-12"
        >
          Back to top ↑
        </LumeniteButton>
      </div>

      <div className="mx-auto mt-16 flex max-w-7xl flex-col gap-4 border-t border-[var(--lm-cream)]/15 pt-6 text-xs text-[var(--lm-cream)]/60 md:flex-row md:justify-between">
        <p className="max-w-2xl">
          Lumenite Creatives acknowledges the Gadigal people of the Eora Nation,
          the Traditional Custodians of the land we create on, and pays respect
          to Elders past and present.
        </p>
        <p>© 2026 Lumenite Creatives</p>
      </div>
    </footer>
  );
}
