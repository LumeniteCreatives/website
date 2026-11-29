"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LumeniteButton } from "@/components/brand/LumeniteButton";

const links = [
  { label: "HOW IT WORKS", href: "#how-it-works" },
  { label: "ABOUT", href: "#about" },
  { label: "FILMS", href: "#films" },
  { label: "PARENTS", href: "#parents" },
  { label: "SCHEDULE", href: "#schedule" },
  { label: "SPONSORS", href: "#sponsors" },
  { label: "FAQ", href: "#faq" },
];

export function EncoreNavbar() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      if (window.innerWidth < 768) {
        setHidden(false);
        return;
      }

      const currentScrollY = window.scrollY;
      if (currentScrollY < 50) setHidden(false);
      else setHidden(currentScrollY > lastScrollY);
      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 top-4 z-50 w-full px-4 transition-transform duration-300 ease-out ${
        hidden ? "-translate-y-[calc(100%+1rem)]" : "translate-y-0"
      }`}
    >
      <nav
        aria-label="Main"
        className="relative mx-auto flex max-w-7xl items-center justify-between rounded-sm border border-[var(--lm-navy)]/15 bg-[var(--lm-cream)] px-2 py-2 md:px-3"
      >
        {/* todo: use Lumenite logo when ready */}
        <Link href="/" aria-label="Go to home">
          <Image
            src="/branding/logo.svg"
            alt="Lumenite Creatives"
            width={64}
            height={64}
            priority
          />
        </Link>

        <div className="absolute left-1/2 hidden -translate-x-1/2 items-center lg:flex">
          {links.map((link, index) => (
            <div key={link.href} className="flex items-center">
              <a
                href={link.href}
                className="whitespace-nowrap px-2.5 py-2 text-sm font-bold tracking-[0.12em] transition-colors hover:text-[var(--lm-green)]"
              >
                {link.label}
              </a>
              {index < links.length - 1 && (
                <span
                  aria-hidden="true"
                  className="text-sm text-[var(--lm-navy)]/40"
                >
                  /
                </span>
              )}
            </div>
          ))}
        </div>

        <LumeniteButton href="https://lumenitecreatives.fillout.com/rsvp">
          REGISTER INTEREST {">"}
        </LumeniteButton>
      </nav>
    </header>
  );
}
