import { EMAIL } from "@/components/encore/links";

export function Contact() {
  return (
    <section className="bg-[var(--lm-navy-soft)] py-16 text-[var(--lm-cream)]">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 md:flex-row md:items-center">
        <h2 className="lm-title text-5xl">
          Have a
          <br />
          <span className="text-[var(--lm-green)]">question?</span>
        </h2>
        <div className="max-w-full rounded-xl border-2 border-[var(--lm-cyan)] p-6">
          <p className="mb-2 text-sm">
            Encore, sponsoring or mentoring, email us at
          </p>
          <a
            href={`mailto:${EMAIL}`}
            className="lm-subtitle break-all text-xl underline decoration-[var(--lm-cyan)] underline-offset-4 md:text-2xl"
          >
            {EMAIL}
          </a>
        </div>
      </div>
    </section>
  );
}
