import { useEffect, useId, useRef, useState } from 'react';
import { Link, Navigate } from 'react-router';
import FormError from '@/shared/components/FormError.jsx';
import FormField from '@/shared/components/FormField.jsx';
import { useSubmit } from '@/shared/hooks/useSubmit.js';
import {
  ALIAS_POLICY_MESSAGE,
  isAliasAllowed,
} from '@web-platform/shared/alias-policy.js';
import { useAuth } from '../AuthContext.jsx';
import {
  listRegistrationCountries,
  register,
  searchRegistrationCities,
} from '../api.js';
import { authErrorMessage, formatWait } from '../errors.js';
import SearchableSelect from '../components/SearchableSelect.jsx';
import { MAX_PASSWORD_BYTES, passwordByteLength } from '../validation.js';
import { useAuthLocale } from '../locale.js';

const EMAIL_RE = /^\S+@\S+\.\S+$/;

const INITIAL = {
  alias: '',
  email: '',
  password: '',
  confirm: '',
  nombre: '',
  ciudad: '',
  pais: '',
  terminos: false,
  privacidad: false,
  comunicaciones: false,
};

function validate(form, countryCode, citySelected, t) {
  const errors = {};
  const alias = form.alias.trim();
  if (alias.length < 3 || alias.length > 30) {
    errors.alias = t('El alias debe tener entre 3 y 30 caracteres.');
  } else if (!isAliasAllowed(alias)) {
    errors.alias = t(ALIAS_POLICY_MESSAGE);
  }
  if (!EMAIL_RE.test(form.email.trim())) errors.email = t('Introduce un email válido.');
  if (form.password.length < 8) {
    errors.password = t('La contraseña debe tener al menos {count} caracteres.', { count: '8' });
  } else if (passwordByteLength(form.password) > MAX_PASSWORD_BYTES) {
    errors.password = t('La contraseña no puede superar 72 bytes.');
  }
  if (form.confirm !== form.password) errors.confirm = t('Las contraseñas no coinciden.');
  if (!form.terminos) errors.terminos = t('Debes aceptar los términos de uso.');
  if (!form.privacidad) {
    errors.privacidad = t('Debes aceptar la política de privacidad.');
  }
  if (form.pais && !countryCode) {
    errors.pais = t('Selecciona un país de la lista.');
  }
  if (form.ciudad && (!countryCode || !citySelected)) {
    errors.ciudad = t('Selecciona una ciudad de la lista del país elegido.');
  }
  return errors;
}

function Check({ label, error, ref, ...props }) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div>
      <label htmlFor={id} className="flex items-start gap-2 text-sm">
        <input
          id={id}
          ref={ref}
          type="checkbox"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className="mt-0.5 size-4 accent-emerald-700"
          {...props}
        />
        <span>{label}</span>
      </label>
      {error && (
        <p id={errorId} className="mt-1 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

export default function RegisterPage() {
  const { language, t } = useAuthLocale();
  const { isAuthenticated } = useAuth();
  const { submit, loading, error, clearError, secondsLeft } = useSubmit(register);
  const [form, setForm] = useState(INITIAL);
  const [fieldErrors, setFieldErrors] = useState({});
  const [countryCode, setCountryCode] = useState('');
  const [citySelected, setCitySelected] = useState(false);
  const [countryOptions, setCountryOptions] = useState([]);
  const [cityOptions, setCityOptions] = useState([]);
  const [countriesLoading, setCountriesLoading] = useState(true);
  const [citiesLoading, setCitiesLoading] = useState(false);
  const [locationError, setLocationError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [doneEmail, setDoneEmail] = useState(null);
  const refs = useRef({});
  const doneHeading = useRef(null);

  useEffect(() => {
    if (doneEmail) doneHeading.current?.focus();
  }, [doneEmail]);

  useEffect(() => {
    let active = true;
    listRegistrationCountries()
      .then(({ countries: options }) => {
        if (active) {
          setCountryOptions(options);
          setCountriesLoading(false);
        }
      })
      .catch((requestError) => {
        if (active) {
          setLocationError(authErrorMessage(requestError, language));
          setCountriesLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, [language]);

  useEffect(() => {
    if (!countryCode || form.ciudad.trim().length < 1) {
      setCityOptions([]);
      setCitiesLoading(false);
      return undefined;
    }

    let active = true;
    setCitiesLoading(true);
    const timeout = setTimeout(() => {
      searchRegistrationCities({
        country: countryCode,
        query: form.ciudad.trim(),
      })
        .then(({ cities: options }) => {
          if (active) {
            setCityOptions(options);
            setLocationError('');
          }
        })
        .catch((requestError) => {
          if (active) setLocationError(authErrorMessage(requestError, language));
        })
        .finally(() => {
          if (active) setCitiesLoading(false);
        });
    }, 200);

    return () => {
      active = false;
      clearTimeout(timeout);
    };
  }, [countryCode, form.ciudad, language]);

  if (isAuthenticated) return <Navigate to="/" replace />;

  const setField = (name) => (event) => {
    const value =
      event.target.type === 'checkbox' ? event.target.checked : event.target.value;
    setForm((current) => ({ ...current, [name]: value }));
    setFieldErrors((current) => {
      const { [name]: _removed, ...rest } = current;
      return rest;
    });
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    if (loading || secondsLeft > 0) return;

    const errors = validate(form, countryCode, citySelected, t);
    setFieldErrors(errors);
    const firstError = Object.keys(errors)[0];
    if (firstError) {
      refs.current[firstError]?.focus();
      return;
    }

    const body = {
      alias: form.alias.trim(),
      email: form.email.trim().toLowerCase(),
      password: form.password,
      consentimientos: {
        terminos: true,
        privacidad: true,
        comunicaciones: form.comunicaciones,
      },
    };
    for (const key of ['nombre', 'ciudad', 'pais']) {
      const value = form[key].trim();
      if (value) body[key] = value;
    }

    clearError();
    const result = await submit(body);
    if (result.ok) setDoneEmail(body.email);
  };

  if (doneEmail) {
    return (
      <section className="mx-auto max-w-lg rounded-lg border bg-white p-6 shadow-sm">
        <h1 ref={doneHeading} tabIndex={-1} className="text-2xl font-bold outline-none">
          {t('Revisa tu correo')}
        </h1>
        <p role="status" className="mt-3 break-words text-slate-600">
          {t('Si los datos permiten crear la cuenta, hemos enviado un enlace de verificación a {email}. Tienes que verificar tu email antes de poder iniciar sesión. Si ese email ya tenía una cuenta, recibirás un aviso con las opciones para acceder.', { email: doneEmail })}
        </p>
        <p className="mt-4 text-sm text-slate-600">
          {t('¿No te ha llegado?')}{' '}
          <Link
            to="/resend-verification"
            state={{ email: doneEmail }}
            className="text-emerald-700 underline"
          >
            {t('Reenviar el correo')}
          </Link>
        </p>
        <Link to="/login" className="mt-4 inline-block text-emerald-700 underline">
          {t('Ir a iniciar sesión')}
        </Link>
      </section>
    );
  }

  const text = (name, label, props = {}) => (
    <FormField
      label={label}
      name={name}
      value={form[name]}
      onChange={setField(name)}
      error={fieldErrors[name]}
      ref={(element) => {
        refs.current[name] = element;
      }}
      {...props}
    />
  );

  return (
    <section className="mx-auto max-w-lg">
      <h1 className="text-2xl font-bold">{t('Crear cuenta')}</h1>
      <p className="mt-1 text-sm text-slate-500">
        {t('Los campos marcados con * son obligatorios.')}
      </p>
      <form
        onSubmit={onSubmit}
        noValidate
        className="mt-4 space-y-4 rounded-lg border bg-white p-6 shadow-sm"
      >
        {text('alias', t('Alias'), {
          required: true,
          autoComplete: 'username',
          hint: t('Entre 3 y 30 caracteres.'),
        })}
        {text('email', t('Email'), {
          required: true,
          type: 'email',
          autoComplete: 'email',
          maxLength: 191,
        })}
        <div className="relative">
          {text('password', t('Contraseña'), {
            required: true,
            type: showPassword ? 'text' : 'password',
            autoComplete: 'new-password',
            onPaste: (event) => event.preventDefault(),
            className: 'pr-20',
            maxLength: MAX_PASSWORD_BYTES,
            hint: t('Mínimo {count} caracteres y máximo 72 bytes.', { count: '8' }),
          })}
          <button
            type="button"
            onClick={() => setShowPassword((visible) => !visible)}
            aria-pressed={showPassword}
            className="absolute right-2 top-8 rounded px-2 py-1 text-sm text-emerald-700 underline"
          >
            {showPassword ? t('Ocultar') : t('Mostrar')}
          </button>
        </div>
        {text('confirm', t('Repite la contraseña'), {
          required: true,
          type: showPassword ? 'text' : 'password',
          autoComplete: 'new-password',
          onPaste: (event) => event.preventDefault(),
        })}
        {text('nombre', t('Nombre'), { autoComplete: 'name', maxLength: 191 })}
        <SearchableSelect
          label={t('País')}
          value={form.pais}
          options={countryOptions.map(({ name }) => name)}
          placeholder={t('Busca un país')}
          hint={
            countriesLoading
              ? t('Cargando países…')
              : t('Escribe para buscar y selecciona un país de la lista.')
          }
          error={fieldErrors.pais}
          disabled={countriesLoading || countryOptions.length === 0}
          inputRef={(element) => {
            refs.current.pais = element;
          }}
          onChange={(value) => {
            setCountryCode('');
            setCitySelected(false);
            setForm((current) => ({ ...current, pais: value, ciudad: '' }));
            setFieldErrors((current) => {
              const { pais: _pais, ciudad: _ciudad, ...rest } = current;
              return rest;
            });
          }}
          onSelect={(name) => {
            setCountryCode(
              countryOptions.find((country) => country.name === name)?.code ??
                '',
            );
            setCitySelected(false);
            setCityOptions([]);
            setForm((current) => ({ ...current, pais: name, ciudad: '' }));
            setFieldErrors((current) => {
              const { pais: _pais, ciudad: _ciudad, ...rest } = current;
              return rest;
            });
          }}
        />
        <SearchableSelect
          label={t('Ciudad')}
          value={form.ciudad}
          options={cityOptions}
          placeholder={countryCode ? t('Busca una ciudad') : t('Primero elige un país')}
          hint={t('Escribe para buscar entre las ciudades del país seleccionado.')}
          error={fieldErrors.ciudad}
          disabled={!countryCode}
          loading={citiesLoading}
          inputRef={(element) => {
            refs.current.ciudad = element;
          }}
          onChange={(value) => {
            setCitySelected(false);
            setCityOptions([]);
            setForm((current) => ({ ...current, ciudad: value }));
            setFieldErrors((current) => {
              const { ciudad: _ciudad, ...rest } = current;
              return rest;
            });
          }}
          onSelect={(name) => {
            setCitySelected(true);
            setForm((current) => ({ ...current, ciudad: name }));
            setFieldErrors((current) => {
              const { ciudad: _ciudad, ...rest } = current;
              return rest;
            });
          }}
        />
        {locationError && <FormError message={locationError} />}

        <fieldset className="space-y-3">
          <legend className="text-sm font-medium">{t('Consentimientos')}</legend>
          <Check
            label={t('Acepto los términos de uso *')}
            checked={form.terminos}
            onChange={setField('terminos')}
            error={fieldErrors.terminos}
            ref={(element) => {
              refs.current.terminos = element;
            }}
          />
          <Check
            label={t('He leído y acepto la política de privacidad *')}
            checked={form.privacidad}
            onChange={setField('privacidad')}
            error={fieldErrors.privacidad}
            ref={(element) => {
              refs.current.privacidad = element;
            }}
          />
          <Check
            label={t('Quiero recibir comunicaciones de la organización (opcional)')}
            checked={form.comunicaciones}
            onChange={setField('comunicaciones')}
          />
        </fieldset>

        <FormError message={authErrorMessage(error, language)} />
        <button
          type="submit"
          disabled={loading || secondsLeft > 0}
          className="w-full rounded-md bg-emerald-700 px-4 py-2 font-medium text-white disabled:opacity-50"
        >
          {loading
            ? t('Creando cuenta…')
            : secondsLeft > 0
              ? t('Espera {wait}', { wait: formatWait(secondsLeft) })
              : t('Crear cuenta')}
        </button>
      </form>
      <p className="mt-4 text-center text-sm text-slate-600">
        {t('¿Ya tienes cuenta?')}{' '}
        <Link to="/login" className="text-emerald-700 underline">
          {t('Iniciar sesión')}
        </Link>
      </p>
    </section>
  );
}
