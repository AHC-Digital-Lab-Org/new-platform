import SmartLink from './SmartLink.jsx';

export default function AudienceSection({ content }) {
  return (
    <section
      id={content.id}
      aria-labelledby="audiences-title"
      className="scroll-mt-24 bg-soft py-16"
    >
      <div className="mx-auto max-w-6xl px-4">
        <h2 id="audiences-title" className="text-3xl font-bold text-brand-title">
          {content.title}
        </h2>
        <p className="mt-2 max-w-2xl text-ink/80">{content.intro}</p>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {content.items.map((item) => (
            <li
              key={item.id}
              className="flex flex-col rounded-2xl border border-line bg-card p-6"
            >
              <h3 className="text-xl font-bold text-brand-dark">{item.title}</h3>
              <p className="mt-2 flex-1 text-sm text-ink/80">{item.text}</p>
              <SmartLink
                href={item.cta.href}
                className="mt-5 inline-flex justify-center rounded-lg bg-brand-dark px-4 py-2 text-center text-sm font-bold text-white hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark"
              >
                {item.cta.label}
              </SmartLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
