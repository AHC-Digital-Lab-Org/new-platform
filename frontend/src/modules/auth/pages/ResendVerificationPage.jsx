import { useLocation } from 'react-router';
import EmailRequestForm from '../components/EmailRequestForm.jsx';
import { resendVerification } from '../api.js';
import { useAuthLocale } from '../locale.js';

export default function ResendVerificationPage() {
  const location = useLocation();
  const { t } = useAuthLocale();

  return (
    <EmailRequestForm
      title={t('Reenviar verificación de email')}
      intro={t('Escribe el email con el que te registraste y, si todavía no está verificado, te enviaremos un enlace nuevo.')}
      submitLabel={t('Reenviar enlace')}
      loadingLabel={t('Enviando…')}
      action={resendVerification}
      initialEmail={location.state?.email ?? ''}
    />
  );
}
