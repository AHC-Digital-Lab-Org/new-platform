import { useOutletContext } from 'react-router';
import ContactLinks from '../landing/ContactLinks.jsx';
import { CONTACT } from '../landing/facts.js';
import { getSite } from './content/index.js';
import SiteLink from './SiteLink.jsx';

const focus = 'focus-visible:outline-2 focus-visible:outline-brand-dark';
const primary = `inline-block max-w-full rounded-lg bg-brand-dark px-5 py-3 text-center font-bold text-white hover:bg-ink ${focus}`;
const secondary = `inline-block max-w-full rounded-lg border-2 border-brand-dark px-5 py-2.5 text-center font-bold text-brand-dark hover:bg-soft ${focus}`;
const textLink = `font-semibold text-brand-dark underline underline-offset-2 hover:text-ink ${focus}`;

function Flow({ flow, newTab }) {
  return (
    <nav aria-label={flow.label} className="mb-6">
      <ol className="flex flex-wrap items-center gap-2 text-sm">
        {flow.steps.map((step, index) => (
          <li key={step.href}>
            <SiteLink
              href={step.href}
              newTabLabel={newTab}
              aria-current={index === flow.current ? 'step' : undefined}
              className={`inline-flex min-h-10 items-center gap-1 rounded-full border border-line bg-card px-3 font-semibold text-brand-dark hover:bg-soft aria-[current]:border-brand-dark aria-[current]:bg-brand-dark aria-[current]:text-white ${focus}`}
            >
              {index + 1}. {step.label}
            </SiteLink>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function Card({ item, number, newTab }) {
  return (
    <li className="flex min-w-0 flex-col rounded-2xl border border-line bg-card p-5 wrap-break-word">
      <h3 className="text-lg font-bold text-brand-dark">
        {number && <span>{number}. </span>}
        {item.href && !item.link ? (
          <SiteLink href={item.href} newTabLabel={newTab} className={textLink}>
            {item.title}
          </SiteLink>
        ) : (
          item.title
        )}
      </h3>
      {item.text && <p className="mt-1 flex-1 text-sm">{item.text}</p>}
      {item.link && (
        <p className="mt-3 text-sm">
          <SiteLink href={item.href} newTabLabel={newTab} className={textLink}>
            {item.link}
          </SiteLink>
        </p>
      )}
    </li>
  );
}

function Section({ section, newTab }) {
  const List = section.ordered ? 'ol' : 'ul';
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-bold text-brand-title">{section.heading}</h2>
      {section.text && <p className="mt-2 max-w-3xl">{section.text}</p>}
      {section.list && (
        <List className={`mt-3 max-w-3xl space-y-1 pl-5 ${section.ordered ? 'list-decimal' : 'list-disc'}`}>
          {section.list.map((entry) => (
            <li key={entry}>{entry}</li>
          ))}
        </List>
      )}
      {section.items && (
        <List className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {section.items.map((item, index) => (
            <Card
              key={item.title}
              item={item}
              number={section.ordered ? index + 1 : undefined}
              newTab={newTab}
            />
          ))}
        </List>
      )}
    </section>
  );
}

export default function SitePage({ id }) {
  const { language } = useOutletContext();
  const { ui, pages } = getSite(language);
  const page = pages[id];

  return (
    <article className="pb-10">
      {page.flow && <Flow flow={page.flow} newTab={ui.newTab} />}
      <h1 className="text-3xl font-black leading-tight wrap-break-word text-ink sm:text-5xl">
        {page.title}
      </h1>
      <p className="mt-4 max-w-3xl text-lg">{page.lead}</p>
      {page.actions && (
        <div className="mt-6 flex flex-wrap gap-3">
          {page.actions.map((action, index) => (
            <SiteLink
              key={action.href}
              href={action.href}
              newTabLabel={ui.newTab}
              className={index === 0 ? primary : secondary}
            >
              {action.label}
            </SiteLink>
          ))}
        </div>
      )}
      {page.contact && (
        <section className="mt-10">
          <h2 className="text-2xl font-bold text-brand-title">{ui.contactHeading}</h2>
          <ContactLinks className="mt-3 gap-y-3" linkClassName="min-h-6 text-brand-dark hover:underline" />
          <address className="mt-2 not-italic">{CONTACT.address}</address>
        </section>
      )}
      {page.sections?.map((section) => (
        <Section key={section.heading} section={section} newTab={ui.newTab} />
      ))}
      {page.faq && (
        <div className="mt-8 max-w-3xl space-y-2">
          {page.faq.map((entry) => (
            <details key={entry.q} className="rounded-xl border border-line bg-card px-4 py-3">
              <summary className={`cursor-pointer font-bold text-brand-dark ${focus}`}>{entry.q}</summary>
              <p className="mt-2">{entry.a}</p>
              {entry.href && (
                <p className="mt-2 text-sm">
                  <SiteLink href={entry.href} newTabLabel={ui.newTab} className={textLink}>
                    {entry.link}
                  </SiteLink>
                </p>
              )}
            </details>
          ))}
        </div>
      )}
      {page.sources && (
        <aside className="mt-10 border-t border-line pt-4">
          <h2 className="text-lg font-bold text-brand-title">{ui.sources}</h2>
          <ul className="mt-2 flex flex-col items-start gap-2 text-sm">
            {page.sources.map((source) => (
              <li key={source.href}>
                <SiteLink href={source.href} newTabLabel={ui.newTab} className={textLink}>
                  {source.label}
                </SiteLink>
              </li>
            ))}
          </ul>
        </aside>
      )}
    </article>
  );
}
