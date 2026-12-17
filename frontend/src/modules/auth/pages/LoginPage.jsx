import { useRef, useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router';
import FormError from '@/shared/components/FormError.jsx';
import FormField from '@/shared/components/FormField.jsx';
import { useSubmit } from '@/shared/hooks/useSubmit.js';
import { useAuth } from '../AuthContext.jsx';
import SupportLink from '../components/SupportLink.jsx';
import RecoveryNotice from '../components/RecoveryNotice.jsx';
import TwoFactorStep from '../components/TwoFactorStep.jsx';
import { authErrorMessage, formatWait } from '../errors.js';
import { EMAIL_RE } from '../validation.js';
import { useAuthLocale } from '../locale.js';

export default function LoginPage() {
  const { language, t } = useAuthLocale();
  const { status, isAuthenticated, login, applySession } = useAuth();
  const location = useLocation();
  const { submit, loading, error, clearError, secondsLeft } = useSubmit(login);
  const [form, setForm] = useState({ email: '', password: '' });
  const [fieldErrors, setFieldErrors] = useState({});
  const [twoFactorToken, setTwoFactorToken] = useState(null);
  const [recoveryRemaining, setRecoveryRemaining] = useState(null);
  const [notice, setNotice] = useState(null);
  const refs = useRef({});

  const from = location.state?.from
    ? `${location.state.from.pathname}${location.state.from.search ?? ''}`
    : '/';

  if (recoveryRemaining !== null) {
    return <RecoveryNotice remaining={recoveryRemaining} to={from} />;
  }
  if (isAuthenticated) return <Navigate to={from} replace />;
  if (status === 'loading') return <p className="text-slate-500">{t('Cargando…')}</p>;

  const onChange = (name) => (event) => {
    setForm((current) => ({ ...current, [name]: event.target.value }));
    setFieldErrors((current) => {
      const { [name]: _removed, ...rest } = current;
      return rest;
    });
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    if (loading || secondsLeft > 0) return;

    const errors = {};
    if (!EMAIL_RE.test(form.email.trim())) {
      errors.email = t('Introduce un email válido.');
    }
    if (!form.password) errors.password = t('Introduce tu contraseña.');
    setFieldErrors(errors);
    const firstError = Object.keys(errors)[0];
    if (firstError) {
      refs.current[firstError]?.focus();
      return;
    }

    clearError();
    setNotice(null);
    const result = await submit(form.email.trim().toLowerCase(), form.password);
    if (result.ok && result.data.twoFactorRequired) {
      setForm((current) => ({ ...current, password: '' }));
      setTwoFactorToken(result.data.twoFactorToken);
    }
  };

  const onTwoFactorSuccess = ({ token, user, recoveryCodesRemaining: remaining }) => {
    if (typeof remaining === 'number') setRecoveryRemaining(remaining);
    applySession(token, user);
  };

  if (twoFactorToken) {
    return (
      <TwoFactorStep
        twoFactorToken={twoFactorToken}
        onSuccess={onTwoFactorSuccess}
        onExpired={() => {
          setTwoFactorToken(null);
          setNotice(t('La verificación en dos pasos ha caducado. Inicia sesión de nuevo.'));
        }}
        onBack={() => setTwoFactorToken(null)}
      />
    );
  }

  const bannerText =
    notice ??
    (location.state?.sessionExpired
      ? t('Tu sesión ha caducado. Inicia sesión de nuevo.')
      : location.state?.loggedOutAll
        ? t('Se han cerrado todas tus sesiones. Inicia sesión de nuevo.')
        : null);

  return (
    <section className="mx-auto max-w-md">
      <div className="mb-5">
        <p className="mb-2 inline-flex items-center gap-2 rounded-full bg-soft px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-dark">
          <span aria-hidden="true" className="size-2 rounded-full bg-brand" />
          AHC · {t('Área personal')}
        </p>
        <h1 className="text-3xl font-black tracking-tight text-ink">
          {t('Iniciar sesión')}
        </h1>
        <p className="mt-1 text-sm text-brand-title">
          {t('Accede a tu cuenta para continuar.')}
        </p>
      </div>
      {bannerText && (
        <p
          role="status"
          className="mt-4 rounded-md border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-900"
        >
          {bannerText}
        </p>
      )}
      <form
        onSubmit={onSubmit}
        noValidate
        className="space-y-4 rounded-2xl border border-line bg-white p-6 shadow-lg shadow-brand-title/10 sm:p-7"
      >
        <FormField
          label={t('Email')}
          type="email"
          name="email"
          autoComplete="email"
          required
          value={form.email}
          onChange={onChange('email')}
          error={fieldErrors.email}
          ref={(element) => {
            refs.current.email = element;
          }}
        />
        <FormField
          label={t('Contraseña')}
          type="password"
          name="password"
          autoComplete="current-password"
          required
          value={form.password}
          onChange={onChange('password')}
          error={fieldErrors.password}
          ref={(element) => {
            refs.current.password = element;
          }}
        />
        <FormError message={authErrorMessage(error, language)} />
        {error?.code === 'ACCOUNT_INACTIVE' && (
          <p className="text-sm">
            <SupportLink>{t('Contactar con soporte')}</SupportLink>
          </p>
        )}
        {error?.code === 'INVALID_CREDENTIALS' && (
          <p className="text-sm">
            <Link
              to="/resend-verification"
              state={{ email: form.email.trim() }}
              className="font-medium text-brand-dark underline decoration-brand/40 underline-offset-4 hover:text-brand-title"
            >
              {t('Reenviar el correo de verificación')}
            </Link>
          </p>
        )}
        <button
          type="submit"
          disabled={loading || secondsLeft > 0}
          className="w-full rounded-xl bg-brand-dark px-4 py-3 font-semibold text-white shadow-sm transition hover:bg-brand-title focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark disabled:opacity-50"
        >
          {loading
            ? t('Entrando…')
            : secondsLeft > 0
              ? t('Espera {wait}', { wait: formatWait(secondsLeft) })
              : t('Entrar')}
        </button>
      </form>
      <p className="mt-4 text-center text-sm text-brand-title">
        <Link to="/forgot-password" className="font-medium text-brand-dark underline decoration-brand/40 underline-offset-4 hover:text-brand-title">
          {t('¿Has olvidado tu contraseña?')}
        </Link>
      </p>
      <p className="mt-4 text-center text-sm text-brand-title">
        {t('¿No tienes cuenta?')}{' '}
        <Link to="/register" className="font-medium text-brand-dark underline decoration-brand/40 underline-offset-4 hover:text-brand-title">
          {t('Crear cuenta')}
        </Link>
      </p>
    </section>
  );
}
