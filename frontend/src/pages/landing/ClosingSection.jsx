import SmartLink from './SmartLink.jsx';

export default function ClosingSection({ content }) {
  return (
    <section
      id={content.id}
      aria-labelledby="closing-title"
      className="bg-ocre px-4 py-16 text-ink"
    >
      <div className="mx-auto max-w-4xl text-center">
        <h2 id="closing-title" className="text-3xl font-black sm:text-4xl">
          {content.title}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg">{content.text}</p>
        <SmartLink
          href={content.cta.href}
          className="mt-7 inline-flex rounded-lg bg-brand-dark px-5 py-3 font-bold text-white hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark"
        >
          {content.cta.label}
        </SmartLink>
      </div>
    </section>
  );
}
