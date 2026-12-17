import { useRef, useState } from 'react';
import { useAuth } from '../AuthContext.jsx';
import {
  me,
  regenerateRecoveryCodes,
  twoFactorDisable,
  twoFactorSetup,
} from '../api.js';
import { authErrorMessage } from '../errors.js';
import ReauthForm from './ReauthForm.jsx';
import RecoveryCodes from './RecoveryCodes.jsx';
import TwoFactorSetup from './TwoFactorSetup.jsx';
import { useAuthLocale } from '../locale.js';

export default function TwoFactorSection() {
  const { language, t } = useAuthLocale();
  const { user, updateUser, applySession } = useAuth();
  const [view, setView] = useState({ name: 'idle' });
  const [notice, setNotice] = useState('');
  const heading = useRef(null);

  const backToIdle = (message = '') => {
    setNotice(message);
    setView({ name: 'idle' });
    setTimeout(() => heading.current?.focus(), 0);
  };

  const refreshUser = async () => {
    try {
      const data = await me();
      updateUser(data.user);
    } catch (error) {
      setNotice(authErrorMessage(error, language));
    }
  };

  // El 2FA pudo desactivarse en otra pestaña o dispositivo: se vuelve a leer la
  // cuenta para no dejar en pantalla acciones que ya solo pueden fallar.
  const onReauthError = (error) => {
    if (error.code === 'TWO_FACTOR_NOT_ENABLED') {
      backToIdle();
      refreshUser();
    }
  };

  if (view.name === 'codes') {
    const enabled = view.kind === 'enabled';
    return (
      <section>
        <RecoveryCodes
          codes={view.codes}
          title={
            enabled
              ? t('Verificación activada: guarda tus códigos de recuperación')
              : t('Códigos de recuperación nuevos')
          }
          onDone={() =>
            backToIdle(
              enabled
                ? t('Verificación en dos pasos activada. Se han cerrado tus otras sesiones abiertas.')
                : t('Códigos de recuperación nuevos guardados. Los anteriores ya no funcionan.'),
            )
          }
        />
      </section>
    );
  }

  if (view.name === 'confirm-password') {
    return (
      <section>
        <ReauthForm
          title={t('Confirma tu contraseña')}
          description={t('Para activar la verificación en dos pasos necesitamos comprobar que eres tú.')}
          submitLabel={t('Continuar')}
          loadingLabel={t('Preparando…')}
          requireCode={false}
          action={twoFactorSetup}
          onCancel={() => backToIdle()}
          onSuccess={(setup) => setView({ name: 'setup', setup })}
          onError={(error) => {
            if (error.code === 'TWO_FACTOR_ALREADY_ENABLED') {
              backToIdle();
              refreshUser();
            }
          }}
        />
      </section>
    );
  }

  if (view.name === 'setup') {
    return (
      <section>
        <TwoFactorSetup
          setup={view.setup}
          onCancel={() => backToIdle()}
          onEnabled={({ token, user: updated, recoveryCodes }) => {
            applySession(token, updated);
            setView({ name: 'codes', codes: recoveryCodes, kind: 'enabled' });
          }}
        />
      </section>
    );
  }

  if (view.name === 'disable') {
    return (
      <section>
        <ReauthForm
          title={t('Desactivar la verificación en dos pasos')}
          description={t('Tu cuenta quedará protegida solo por la contraseña y se borrarán tus códigos de recuperación.')}
          submitLabel={t('Desactivar')}
          loadingLabel={t('Desactivando…')}
          danger
          action={twoFactorDisable}
          onError={onReauthError}
          onCancel={() => backToIdle()}
          onSuccess={({ user: updated }) => {
            updateUser(updated);
            backToIdle(t('Verificación en dos pasos desactivada.'));
          }}
        />
      </section>
    );
  }

  if (view.name === 'regenerate') {
    return (
      <section>
        <ReauthForm
          title={t('Generar códigos de recuperación nuevos')}
          description={t('Los códigos que tengas ahora dejarán de funcionar.')}
          submitLabel={t('Generar códigos')}
          loadingLabel={t('Generando…')}
          action={regenerateRecoveryCodes}
          onError={onReauthError}
          onCancel={() => backToIdle()}
          onSuccess={({ recoveryCodes }) =>
            setView({ name: 'codes', codes: recoveryCodes, kind: 'regenerated' })
          }
        />
      </section>
    );
  }

  return (
    <section className="space-y-3 rounded-lg border bg-white p-6 shadow-sm">
      <h2
        ref={heading}
        tabIndex={-1}
        className="text-lg font-semibold outline-none"
      >
        {t('Verificación en dos pasos')}
      </h2>
      <div role="status">
        {notice && (
          <p className="rounded-md border border-emerald-300 bg-emerald-50 px-3 py-2 text-sm text-emerald-900">
            {notice}
          </p>
        )}
      </div>
      {user.twoFactorOn ? (
        <>
          <p className="text-sm text-slate-600">
            {t('Estado: activada. Al iniciar sesión te pediremos un código de tu app de autenticación.')}
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                setNotice('');
                setView({ name: 'regenerate' });
              }}
              className="rounded-md border border-slate-400 px-4 py-2 font-medium"
            >
              {t('Generar códigos de recuperación nuevos')}
            </button>
            <button
              type="button"
              onClick={() => {
                setNotice('');
                setView({ name: 'disable' });
              }}
              className="rounded-md border border-red-700 px-4 py-2 font-medium text-red-700 hover:bg-red-50"
            >
              {t('Desactivar verificación en dos pasos')}
            </button>
          </div>
        </>
      ) : (
        <>
          <p className="text-sm text-slate-600">
            {t('Estado: desactivada. Añade una capa extra de seguridad: además de la contraseña, se pedirá un código que genera tu móvil.')}
          </p>
          <button
            type="button"
            onClick={() => {
              setNotice('');
              setView({ name: 'confirm-password' });
            }}
            className="rounded-md bg-emerald-700 px-4 py-2 font-medium text-white"
          >
            {t('Activar verificación en dos pasos')}
          </button>
        </>
      )}
    </section>
  );
}
