import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '@/modules/auth/AuthContext.jsx';
import { addAlPlan, getPlan } from './api.js';

// Qué gestos del catálogo están ya en el plan de la persona con sesión.
export function usePlanGestos() {
  const { status } = useAuth();
  const [codigos, setCodigos] = useState(() => new Set());
  const [enviando, setEnviando] = useState(null);
  const [error, setError] = useState(null);
  const conSesion = status === 'authenticated';

  const marcar = useCallback(
    (codigo) => setCodigos((actuales) => new Set(actuales).add(codigo)),
    [],
  );

  useEffect(() => {
    if (!conSesion) {
      setCodigos(new Set());
      return undefined;
    }
    let cancelado = false;
    getPlan()
      .then(({ items }) => {
        if (!cancelado) {
          setCodigos((actuales) => new Set([...actuales, ...items.map((item) => item.codigo)]));
        }
      })
      // Sin el plan solo se pierde la marca "En tu plan"; al añadir, un 409 la recupera.
      .catch(() => {});
    return () => {
      cancelado = true;
    };
  }, [conSesion]);

  const agregar = async (codigo) => {
    setEnviando(codigo);
    setError(null);
    try {
      await addAlPlan(codigo);
      marcar(codigo);
    } catch (fallo) {
      if (fallo.status === 409) marcar(codigo);
      else setError({ codigo, message: fallo.message, status: fallo.status, code: fallo.code });
    } finally {
      setEnviando(null);
    }
  };

  return { status, codigos, agregar, enviando, error };
}
