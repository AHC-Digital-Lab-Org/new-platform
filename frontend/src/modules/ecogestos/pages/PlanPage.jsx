import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import ErrorStatusPage from '@/pages/ErrorStatusPage.jsx';
import { getPlan, removeDelPlan, updateEstado } from '../api.js';
import { Cargando, ErrorCarga, Vacio } from '../components/Estados.jsx';
import { botonPrincipal, botonSecundario, campo } from '../components/estilos.js';
import Icono from '../components/Icono.jsx';
import ResumenImpacto from '../components/ResumenImpacto.jsx';
import { ESTADOS, formatRango } from '../format.js';
import { mensajeError, useTextos } from '../textos.js';

export default function PlanPage() {
  const [plan, setPlan] = useState(null);
  const [errorCarga, setErrorCarga] = useState(null);
  const [errorAccion, setErrorAccion] = useState(null);
  const [ocupados, setOcupados] = useState(() => new Set());
  const [aviso, setAviso] = useState('');
  const peticion = useRef(0);
  const titulo = useRef(null);
  const { idioma, textos } = useTextos();
  const t = textos.plan;
  // Una acción en curso al cambiar de idioma debe recargar ya en el nuevo.
  const idiomaActual = useRef(idioma);
  idiomaActual.current = idioma;

  // Solo se aplica la respuesta de la última carga pedida.
  const cargar = useCallback(async () => {
    const turno = ++peticion.current;
    setErrorCarga(null);
    try {
      const datos = await getPlan(idiomaActual.current);
      if (turno === peticion.current) setPlan(datos);
    } catch (error) {
      if (turno === peticion.current) setErrorCarga(error);
    }
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar, idioma]);

  const ejecutar = async (codigo, accion, mensaje) => {
    setErrorAccion(null);
    setAviso('');
    setOcupados((actuales) => new Set(actuales).add(codigo));
    try {
      await accion();
      await cargar();
      setAviso(mensaje);
      return true;
    } catch (error) {
      setErrorAccion(error);
      // El plan pudo cambiar en otra pestaña: se vuelve a leer.
      await cargar();
      return false;
    } finally {
      setOcupados((actuales) => {
        const siguientes = new Set(actuales);
        siguientes.delete(codigo);
        return siguientes;
      });
    }
  };

  const cambiarEstado = ({ codigo, gesto }, estado) => {
    const etiqueta = textos.estados[estado].toLowerCase();
    ejecutar(codigo, () => updateEstado(codigo, estado), `${gesto.nombre}: ${etiqueta}.`);
  };

  const quitar = async ({ codigo, gesto }) => {
    if (!window.confirm(t.confirmarQuitar(gesto.nombre))) return;
    const hecho = await ejecutar(codigo, () => removeDelPlan(codigo), t.quitado(gesto.nombre));
    if (hecho) titulo.current?.focus();
  };

  if (errorCarga?.status === 502 && !plan) {
    return <ErrorStatusPage status={502} service="Ecogestos" onRetry={cargar} />;
  }

  return (
    <section>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 ref={titulo} tabIndex={-1} className="text-3xl font-black tracking-tight outline-none">
            {t.titulo}
          </h1>
          <p className="mt-2 text-brand-title">{t.intro}</p>
        </div>
        <Link to="/ecogestos" className={botonSecundario}>{t.verCatalogo}</Link>
      </div>

      <p role="status" className="sr-only">{aviso}</p>
      {errorAccion && (
        <p role="alert" className="mt-4 rounded-xl border border-red-300 bg-red-50 p-3 text-red-800">
          {t.noGuardado} {mensajeError(errorAccion, idioma)}
        </p>
      )}
      {errorCarga && <ErrorCarga error={errorCarga} onRetry={cargar} />}
      {!plan && !errorCarga && <Cargando>{t.cargando}</Cargando>}

      {plan?.items.length === 0 && (
        <Vacio titulo={t.vacio}>
          <p className="mt-1 text-brand-title">{t.vacioAyuda}</p>
          <Link to="/ecogestos" className={`${botonPrincipal} mt-4`}>{t.explorar}</Link>
        </Vacio>
      )}

      {plan?.items.length > 0 && (
        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
          <ul aria-label={t.acciones} className="grid gap-4">
            {plan.items.map((item) => {
              const { codigo, estado, gesto } = item;
              const ocupado = ocupados.has(codigo);
              return (
                <li key={codigo} className="rounded-2xl border border-line bg-white p-4 sm:p-5">
                  <div className="flex gap-3">
                    <span className={`grid size-11 shrink-0 place-items-center rounded-xl ${estado === 'completado' ? 'bg-brand-dark text-white' : 'bg-soft text-brand-dark'}`}>
                      <Icono nombre={gesto.icono} />
                    </span>
                    <div className="min-w-0">
                      <h2 className="font-bold leading-snug">
                        <Link to={`/ecogestos/${codigo}`} className="hover:underline">{gesto.nombre}</Link>
                      </h2>
                      <p className="text-sm text-brand-title">
                        {gesto.etiquetas.categoria} ·{' '}
                        {formatRango(gesto.impactoMinKg, gesto.impactoMaxKg, idioma) ?? textos.gesto.sinCifra}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
                    <label className="block min-w-44 text-sm font-semibold">
                      {t.estado}
                      <select aria-label={t.estadoDe(gesto.nombre)} value={estado} disabled={ocupado} onChange={(event) => cambiarEstado(item, event.target.value)} className={campo}>
                        {ESTADOS.map((valor) => (
                          <option key={valor} value={valor}>{textos.estados[valor]}</option>
                        ))}
                      </select>
                    </label>
                    <button type="button" aria-label={t.quitarGesto(gesto.nombre)} disabled={ocupado} onClick={() => quitar(item)} className={botonSecundario}>
                      {t.quitar}
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
          <ResumenImpacto items={plan.items} resumen={plan.resumen} />
        </div>
      )}
    </section>
  );
}
