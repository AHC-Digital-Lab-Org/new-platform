import { CONTACT_FORM } from '@/shared/navigation.js';
import { useAuthLocale } from '../locale.js';

export default function SupportLink({ children }) {
  const { language } = useAuthLocale();
  return (
    <a
      href={CONTACT_FORM.href[language]}
      target="_blank"
      rel="noreferrer"
      className="font-medium text-emerald-700 underline"
    >
      {children}
    </a>
  );
}
