import EmailRequestForm from '../components/EmailRequestForm.jsx';
import { forgotPassword } from '../api.js';
import { useAuthLocale } from '../locale.js';

export default function ForgotPasswordPage() {
  const { t } = useAuthLocale();
  return (
    <EmailRequestForm
      title={t('Recuperar contraseña')}
      intro={t('Escribe el email de tu cuenta y, si existe, te enviaremos un enlace para elegir una contraseña nueva.')}
      submitLabel={t('Enviar enlace')}
      loadingLabel={t('Enviando…')}
      action={forgotPassword}
    />
  );
}
