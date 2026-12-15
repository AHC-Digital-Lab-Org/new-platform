import Placeholder from './Placeholder.jsx';
import SmartLink from './SmartLink.jsx';

function HighlightedText({ text, stats }) {
  const values = stats
    .map(({ value }) => value)
    .sort((a, b) => b.length - a.length)
    .map((value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const pattern = new RegExp(`(${values.join('|')})`, 'g');

  return text.split(pattern).map((part, index) =>
    stats.some(({ value }) => value === part) ? (
      <strong key={index} className="font-bold text-brand-dark">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

export default function ImpactStorySection({ content }) {
  return (
    <section
      id={content.id}
      aria-labelledby="impact-story-title"
      className="bg-paper px-4 py-8 sm:py-10"
    >
      <div className="mx-auto max-w-6xl">
        <article className="overflow-hidden rounded-3xl border border-line bg-white shadow-lg shadow-brand-title/10">
          <div className="grid min-w-0 gap-5 p-5 sm:p-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-8 lg:p-9">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-dark">
                {content.eyebrow}
              </p>
              <h2
                id="impact-story-title"
                className="mt-2 text-2xl font-black leading-tight text-brand-title sm:text-3xl"
              >
                {content.title}
              </h2>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-ink/80 sm:text-base sm:leading-7">
                {content.shortSummary}
              </p>
              <dl className="mt-5 grid min-w-0 grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-3 xl:grid-cols-5">
                {content.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="min-w-0 border-b border-line pb-3"
                  >
                    <dt className="mt-1 text-xs leading-4 text-ink/70 sm:text-sm">
                      {stat.label}
                    </dt>
                    <dd className="break-words text-[clamp(1.1rem,2.4vw,1.5rem)] font-black leading-tight tracking-tight tabular-nums text-brand-dark">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <details className="group mt-4">
                <summary className="inline-flex cursor-pointer list-none items-center gap-2 rounded-full border border-line bg-paper px-4 py-2 text-sm font-semibold text-brand-dark transition hover:border-brand hover:bg-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark [&::-webkit-details-marker]:hidden">
                  <span>{content.readMore}</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="size-4 transition-transform group-open:rotate-180"
                  >
                    <path d="m3 6 5 5 5-5" />
                  </svg>
                </summary>
                <div className="mt-4 max-w-3xl space-y-3 border-l-2 border-line pl-4 text-sm leading-6 text-ink/80">
                  <p>{content.intro}</p>
                  {content.paragraphs.map((paragraph, index) => (
                    <p key={index}>
                      <HighlightedText text={paragraph} stats={content.stats} />
                    </p>
                  ))}
                  <p className="rounded-xl bg-soft px-4 py-3 font-medium text-brand-dark">
                    {content.restorationNote}
                  </p>
                  <p>{content.future}</p>
                  <p>{content.invitation}</p>
                  <p className="font-semibold text-brand-title">{content.thanks}</p>
                  <SmartLink
                    href="#contacto"
                    className="inline-flex rounded-xl bg-brand-dark px-4 py-2.5 font-bold text-white transition hover:bg-brand-title focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark"
                  >
                    {content.contactCta}
                  </SmartLink>
                </div>
              </details>
            </div>

            <aside className="flex min-w-0 items-center gap-3 border-t border-line pt-4 lg:min-w-56 lg:flex-col lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0 lg:text-center">
              <Placeholder
                label={content.portraitLabel}
                hideLabel
                className="size-16 shrink-0 rounded-full border-brand-title/30 bg-soft p-2 text-[10px] leading-tight text-brand-title sm:size-20"
              />
              <div>
                <p className="text-sm font-bold text-ink sm:text-base">
                  {content.author}
                </p>
                <p className="mt-0.5 text-xs leading-5 text-brand-title">
                  {content.role}
                </p>
                <p className="mt-1 text-[11px] leading-4 text-ink/75">
                  {content.date}
                </p>
              </div>
            </aside>
          </div>
        </article>
      </div>
    </section>
  );
}
