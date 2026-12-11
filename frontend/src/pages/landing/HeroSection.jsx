import Placeholder from './Placeholder.jsx';
import SmartLink from './SmartLink.jsx';

export default function HeroSection({ content }) {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="scroll-mt-24 bg-sage">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <p className="inline-block rounded-full bg-soft px-3 py-1 text-sm font-semibold text-brand-dark">
            {content.badge}
          </p>
          <h1
            id="hero-title"
            className="mt-4 text-4xl font-black leading-tight tracking-tight text-ink sm:text-6xl"
          >
            {content.title}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink/90">{content.text}</p>
          <SmartLink
            href={content.primaryCta.href}
            className="mt-8 inline-flex rounded-lg bg-brand-dark px-5 py-3 font-bold text-white hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark"
          >
            {content.primaryCta.label}
          </SmartLink>
        </div>
        <Placeholder label={content.imageLabel} className="min-h-64 lg:min-h-96" />
      </div>
    </section>
  );
}
