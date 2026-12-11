import { IMPACT_VALUES } from './facts.js';

export default function ImpactSection({ content, language }) {
  const format = new Intl.NumberFormat(language);

  return (
    <section
      id="impacto"
      aria-labelledby="impact-title"
      className="scroll-mt-24 bg-brand-dark py-14 text-white"
    >
      <div className="mx-auto max-w-6xl px-4">
        <h2 id="impact-title" className="text-3xl font-bold">
          {content.title}
        </h2>
        <p className="mt-2 text-white/85">{content.note}</p>
        <dl className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
          {content.labels.map((label, index) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="mt-1 text-sm text-white/85">{label}</dt>
              <dd className="text-3xl font-black sm:text-4xl">
                {format.format(IMPACT_VALUES[index])}
              </dd>
            </div>
          ))}
        </dl>
        <aside
          aria-label={content.chartsTitle}
          className="mt-10 overflow-hidden rounded-2xl border border-dashed border-white/45 bg-white/[0.06] p-4 sm:p-6"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-lg font-bold sm:text-xl">{content.chartsTitle}</h3>
              <p className="mt-1 text-sm text-white/75">{content.chartsNote}</p>
            </div>
            <span className="w-fit rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-white/85">
              {content.chartLibrary}
            </span>
          </div>
          <div
            aria-hidden="true"
            className="mt-5 grid h-24 grid-cols-12 items-end gap-2 rounded-xl border border-white/10 bg-[linear-gradient(to_bottom,transparent_24%,rgba(255,255,255,.1)_25%,transparent_26%,transparent_49%,rgba(255,255,255,.1)_50%,transparent_51%,transparent_74%,rgba(255,255,255,.1)_75%,transparent_76%)] px-3 pt-3 sm:h-32 sm:gap-3 sm:px-6 sm:pt-4"
          >
            {[35, 55, 42, 72, 48, 65, 38, 78, 56, 68, 46, 82].map(
              (height, index) => (
                <span
                  key={index}
                  className="rounded-t-sm bg-white/20"
                  style={{ height: `${height}%` }}
                />
              ),
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}
