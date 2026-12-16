import SmartLink from '../landing/SmartLink.jsx';

// Enlace interno o externo; los externos se abren aparte y lo anuncian.
export default function SiteLink({ href, newTabLabel, children, ...props }) {
  if (href.startsWith('/')) {
    return (
      <SmartLink href={href} {...props}>
        {children}
      </SmartLink>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
      <span aria-hidden="true"> ↗</span>
      <span className="sr-only"> ({newTabLabel})</span>
    </a>
  );
}
