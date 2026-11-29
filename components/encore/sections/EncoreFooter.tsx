import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  SiInstagram,
  SiTiktok,
  SiYoutube,
} from "@icons-pack/react-simple-icons";
import { FormButton } from "@/components/encore/FormButton";
import { SponsorButton } from "@/components/encore/SponsorButton";
import {
  EMAIL,
  INSTAGRAM,
  TIKTOK,
  YOUTUBE,
} from "@/components/encore/links";

const linkClass =
  "text-[var(--lm-cream)] transition-colors hover:text-[var(--lm-cyan)]";

const SOCIALS = [
  { Icon: SiInstagram, name: "Instagram", href: INSTAGRAM },
  { Icon: SiTiktok, name: "TikTok", href: TIKTOK },
  { Icon: SiYoutube, name: "YouTube", href: YOUTUBE },
];

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="mb-4 text-sm font-bold text-[var(--lm-cream)]/60">
        {title}
      </h2>
      <ul className="flex flex-col gap-2.5 text-sm">{children}</ul>
    </div>
  );
}

export function EncoreFooter() {
  return (
    <footer className="bg-[var(--lm-navy)] px-6 pb-8 pt-16 text-[var(--lm-cream)]">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Logo, date, place and socials */}
          <div>
            <div className="flex items-center gap-4">
              {/* todo: use Lumenite logo when ready */}
              <Image
                src="/branding/logo.svg"
                alt=""
                width={48}
                height={48}
                className="h-12 w-12 invert"
              />
              <p className="lm-subtitle text-2xl">Lumenite Encore</p>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-[var(--lm-cream)]/80">
              6 and 7 February 2027
              <br />
              SAE University College, Sydney
            </p>
            <ul className="mt-6 flex items-center gap-6">
              {SOCIALS.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    className="block transition-opacity hover:opacity-50"
                  >
                    <s.Icon size={22} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <Column title="Event details">
            <li>
              <a href="#how-it-works" className={linkClass}>
                How it works
              </a>
            </li>
            <li>
              <a href="#parents" className={linkClass}>
                For parents
              </a>
            </li>
            {/* <li>
              <a href="#schedule" className={linkClass}>
                Schedule
              </a>
            </li> */}
            <li>
              <a href="#faq" className={linkClass}>
                FAQ
              </a>
            </li>
          </Column>

          <Column title="Get involved">
            <li>
              <FormButton form="rsvp" unstyled className={linkClass}>
                Register interest
              </FormButton>
            </li>
            <li>
              <FormButton form="mentor" unstyled className={linkClass}>
                Become a mentor
              </FormButton>
            </li>
            <li>
              <SponsorButton
                unstyled
                className={`${linkClass} cursor-pointer text-left`}
              >
                Sponsor Encore
              </SponsorButton>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className={`${linkClass} break-all`}>
                {EMAIL}
              </a>
            </li>
          </Column>

          <Column title="Information">
            <li>
              <Link href="/terms-of-service" className={linkClass}>
                Terms of Service
              </Link>
            </li>
            <li>
              <Link href="/code-of-conduct" className={linkClass}>
                Code of Conduct
              </Link>
            </li>
            <li>
              <Link href="/safeguarding-policy" className={linkClass}>
                Safeguarding
              </Link>
            </li>
            <li>
              <Link href="/privacy" className={linkClass}>
                Privacy
              </Link>
            </li>
          </Column>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-[var(--lm-cream)]/15 pt-6 text-xs text-[var(--lm-cream)]/60 md:flex-row md:items-start md:justify-between">
          <p className="max-w-2xl">
            Lumenite Creatives acknowledges the Gadigal people of the Eora
            Nation, the Traditional Custodians of the land we create on, and
            pays respect to Elders past and present.
          </p>
          <p className="flex shrink-0 gap-4">
            <span>© 2026 Lumenite Creatives</span>
            <a
              href="#top"
              className="transition-colors hover:text-[var(--lm-cyan)]"
            >
              Back to top ↑
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
