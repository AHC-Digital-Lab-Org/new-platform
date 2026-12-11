export default function HowItWorksSection({ content }) {
  return (
    <section
      id={content.id}
      aria-labelledby="how-title"
      className="scroll-mt-24 py-16"
    >
      <div className="mx-auto max-w-6xl px-4">
        <h2 id="how-title" className="text-3xl font-bold text-brand-title">
          {content.title}
        </h2>
        <p className="mt-2 max-w-2xl text-ink/80">{content.intro}</p>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {content.steps.map((step, index) => (
            <li key={step.id} className="rounded-2xl border border-line bg-card p-6">
              <span
                aria-hidden="true"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-dark font-bold text-white"
              >
                {index + 1}
              </span>
              <h3 className="mt-4 text-xl font-bold text-brand-dark">{step.title}</h3>
              <p className="mt-2 text-sm text-ink/80">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
