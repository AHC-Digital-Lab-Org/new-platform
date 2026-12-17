import ChangePasswordForm from '../components/ChangePasswordForm.jsx';
import LogoutAllSection from '../components/LogoutAllSection.jsx';
import TwoFactorSection from '../components/TwoFactorSection.jsx';
import { useAuthLocale } from '../locale.js';

export default function SecurityPage() {
  const { t } = useAuthLocale();
  return (
    <section className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold">{t('Seguridad de la cuenta')}</h1>
      <ChangePasswordForm />
      <TwoFactorSection />
      <LogoutAllSection />
    </section>
  );
}
