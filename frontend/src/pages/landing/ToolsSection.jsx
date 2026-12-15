import SmartLink from './SmartLink.jsx';

export default function ToolsSection({ content }) {
  return (
    <section
      id={content.id}
      aria-labelledby="tools-title"
      className="bg-soft py-16"
    >
      <div className="mx-auto max-w-6xl px-4">
        <h2 id="tools-title" className="text-3xl font-bold text-brand-title">
          {content.title}
        </h2>
        <p className="mt-2 max-w-2xl text-ink/80">{content.intro}</p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {content.items.map((item) => (
            <li key={item.id} className="rounded-2xl border border-line bg-card p-5">
              <h3 className="text-lg font-bold text-brand-dark">{item.title}</h3>
              <p className="mt-2 text-sm text-ink/80">{item.text}</p>
              {item.href && (
                <SmartLink
                  href={item.href}
                  className="mt-4 inline-block text-sm font-semibold text-brand-dark underline"
                >
                  {item.linkLabel ?? content.linkLabel}
                  {!item.linkLabel && <span className="sr-only">: {item.title}</span>}
                </SmartLink>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
