import { IMPACT_VALUES } from './facts.js';

export default function ImpactSection({ content, language }) {
  const format = new Intl.NumberFormat(language);

  return (
    <section
      id="impacto"
      aria-labelledby="impact-title"
      className="bg-brand-dark py-14 text-white"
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
      </div>
    </section>
  );
}
