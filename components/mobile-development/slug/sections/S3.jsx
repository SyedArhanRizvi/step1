// Server Component (no hooks, no "use client").
import Link from "next/link";
import { Manrope } from "next/font/google";
import { FiCheck, FiArrowUpRight, FiLayers } from "react-icons/fi";

/*
  One clean, modern family replaces Inter Tight + Instrument Serif + the monospace.
  next/font self-hosts it at build time: no external request, no layout shift.
*/
const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export default function S3({ serviceData }) {
  const {
    chapterNumber,
    titlePrefix,
    highlightedTitle,
    shortDescription,
    runtimeSteps = [],
    systemStats = [],
    relatedLinks = [],
  } = serviceData;

  const total = runtimeSteps.length;
  const pad = (n) => String(n).padStart(2, "0");

  return (
    <section
      className={`${manrope.className} relative w-full overflow-clip border-t py-16 antialiased sm:py-24 lg:py-32 theme-bg-light theme-text-dark theme-border-accent`}
    >
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-8 lg:px-12">
        {/* ================= HEADER ================= */}
        <header className="mx-auto mb-12 flex max-w-4xl flex-col items-center justify-center text-center sm:mb-16 lg:mb-20">
          {chapterNumber && (
            <p className="mb-4 inline-flex items-center justify-center gap-3 text-center text-sm font-semibold theme-text-primary">
              {chapterNumber}
            </p>
          )}

          <h2 className="text-balance text-[2rem] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-5xl lg:text-[3.5rem] theme-text-dark">
            {titlePrefix}{" "}
            <span className="theme-gradient-text">{highlightedTitle}</span>
          </h2>

          <p className="mt-5 max-w-3xl text-[15px] leading-[1.75] sm:text-base lg:text-[17px] theme-text-muted">
            {shortDescription}
          </p>
        </header>

        {/* ================= TEXT CARD GRID ================= */}
        <ol className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {runtimeSteps.map((step, idx) => {
            const Icon = step.icon;

            return (
              <li key={step.id ?? idx} className="h-full">
                <article className="group/card flex h-full flex-col rounded-[28px] bg-white p-6 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_20px_50px_-24px_rgba(16,24,40,0.16)] ring-1 ring-black/[0.06] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_1px_2px_rgba(16,24,40,0.04),0_28px_60px_-24px_rgba(16,24,40,0.22)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-7">
                  {/* Top row: step counter, icon/subtitle badge, tech tag */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-sm font-bold tabular-nums theme-text-primary">
                        {pad(idx + 1)}
                        <span className="font-medium theme-text-muted">
                          {" "}
                          / {pad(total)}
                        </span>
                      </span>

                      {step.techTag && (
                        <span className="rounded-full bg-black/[0.045] px-3 py-1 text-xs font-semibold theme-text-dark">
                          {step.techTag}
                        </span>
                      )}
                    </div>

                    {(Icon || step.subtitle) && (
                      <div className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-black/[0.03] px-3 py-1 text-xs font-semibold theme-text-dark">
                        {Icon && (
                          <Icon
                            aria-hidden="true"
                            className="h-3.5 w-3.5 shrink-0 theme-text-primary"
                          />
                        )}
                        {step.subtitle && (
                          <span className="truncate">{step.subtitle}</span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Title, metrics & description */}
                  <h3 className="mt-5 text-balance text-xl font-semibold leading-[1.2] tracking-[-0.02em] sm:text-2xl theme-text-dark">
                    {step.title}
                  </h3>

                  {step.metrics && (
                    <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold theme-text-primary">
                      <FiCheck
                        aria-hidden="true"
                        className="h-3.5 w-3.5 shrink-0"
                      />
                      <span>{step.metrics}</span>
                    </p>
                  )}

                  <p className="mt-3 text-[15px] leading-[1.7] theme-text-muted">
                    {step.desc}
                  </p>

                  {/* Highlights */}
                  {step.highlights?.length > 0 && (
                    <ul className="mt-5 space-y-2.5 border-t border-black/[0.06] pt-5">
                      {step.highlights.map((point, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-sm font-medium leading-snug theme-text-dark"
                        >
                          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)]/10">
                            <FiCheck
                              aria-hidden="true"
                              className="h-2.5 w-2.5 theme-text-primary"
                              strokeWidth={3}
                            />
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Footer link */}
                  {step.interlink && (
                    <div className="mt-auto border-t border-black/[0.07] pt-5">
                      <Link
                        href={step.interlink.href}
                        className="group/link inline-flex items-center gap-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)] theme-text-dark hover:text-[var(--color-primary)]"
                      >
                        <span>{step.interlink.label}</span>
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black/[0.05] transition-all duration-300 group-hover/link:bg-[var(--color-primary)] group-hover/link:text-white">
                          <FiArrowUpRight
                            aria-hidden="true"
                            className="h-4 w-4 transition-transform duration-300 group-hover/link:-translate-y-px group-hover/link:translate-x-px motion-reduce:transition-none"
                          />
                        </span>
                      </Link>
                    </div>
                  )}
                </article>
              </li>
            );
          })}
        </ol>

        {/* ================= SYSTEM STATS ================= */}
        {systemStats.length > 0 && (
          <dl className="mt-12 grid grid-cols-2 overflow-hidden rounded-3xl bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04),0_20px_50px_-28px_rgba(16,24,40,0.18)] ring-1 ring-black/[0.05] sm:mt-16 md:grid-cols-4">
            {systemStats.map((stat, i) => (
              <div
                key={i}
                className="flex flex-col gap-1 border-black/[0.06] p-5 sm:p-7 [&:nth-child(-n+2)]:border-b md:[&:nth-child(-n+2)]:border-b-0 [&:nth-child(odd)]:border-r md:[&:nth-child(odd)]:border-r-0 md:[&:not(:first-child)]:border-l"
              >
                <dt className="text-xs font-semibold theme-text-muted">
                  {stat.label}
                </dt>
                <dd className="text-xl font-bold tracking-tight sm:text-2xl theme-text-dark">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        {/* ================= RELATED LINKS ================= */}
        {relatedLinks.length > 0 && (
          <nav
            aria-label="Related services"
            className="mt-6 flex flex-col gap-4 sm:mt-8 sm:flex-row sm:items-center sm:gap-6"
          >
            <div className="flex shrink-0 items-center gap-2 text-sm font-semibold theme-text-primary">
              <FiLayers aria-hidden="true" className="h-4 w-4" />
              <span>Related services</span>
            </div>
            <ul className="flex flex-wrap gap-2.5">
              {relatedLinks.map((rel, i) => (
                <li key={i}>
                  <Link
                    href={rel.href}
                    className="group/rel inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold shadow-sm ring-1 ring-black/[0.07] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:ring-[var(--color-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 theme-text-dark"
                  >
                    <span>{rel.name}</span>
                    <FiArrowUpRight
                      aria-hidden="true"
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover/rel:-translate-y-px group-hover/rel:translate-x-px"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </section>
  );
}