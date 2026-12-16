import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import ErrorStatusPage from '@/pages/ErrorStatusPage.jsx';
import { useFetch } from '@/shared/hooks/useFetch.js';
import { getCategorias, getGestos, PAGE_SIZE } from '../api.js';
import { Cargando, ErrorCarga, Vacio } from '../components/Estados.jsx';
import { botonPrincipal, botonSecundario, campo } from '../components/estilos.js';
import TarjetaGesto from '../components/TarjetaGesto.jsx';
import { capitalizar, COSTES, DIFICULTADES, PERFILES } from '../format.js';
import { usePlanGestos } from '../usePlanGestos.js';

const FILTROS = ['categoria', 'perfil', 'dificultad', 'coste'];

function Selector({ etiqueta, todos, valor, opciones, onChange }) {
  return (
    <label className="block text-sm font-semibold">
      {etiqueta}
      <select value={valor} onChange={(event) => onChange(event.target.value)} className={campo}>
        <option value="">{todos}</option>
        {opciones.map((opcion) => (
          <option key={opcion.valor} value={opcion.valor}>{opcion.texto}</option>
        ))}
      </select>
    </label>
  );
}

const comoOpciones = (valores) =>
  valores.map((valor) => ({ valor, texto: capitalizar(valor) }));

export default function CatalogoPage() {
  // Los filtros viven en la URL: se conservan al volver de una ficha y se pueden compartir.
  const [params, setParams] = useSearchParams();
  const filtros = Object.fromEntries(
    ['q', ...FILTROS].map((clave) => [clave, params.get(clave) ?? '']),
  );
  const page = Math.max(1, Number.parseInt(params.get('page'), 10) || 1);
  const activos = FILTROS.filter((clave) => filtros[clave]).length;

  const [texto, setTexto] = useState(filtros.q);
  const [abiertos, setAbiertos] = useState(false);
  const [retry, setRetry] = useState(0);
  const plan = usePlanGestos();
  const reintentar = () => setRetry((actual) => actual + 1);

  const cambiar = (clave, valor, opciones) => {
    setParams((actuales) => {
      const siguientes = new URLSearchParams(actuales);
      if (valor) siguientes.set(clave, valor);
      else siguientes.delete(clave);
      if (clave !== 'page') siguientes.delete('page');
      return siguientes;
    }, opciones);
  };

  useEffect(() => {
    setTexto((actual) => (actual.trim() === filtros.q ? actual : filtros.q));
  }, [filtros.q]);

  useEffect(() => {
    if (texto.trim() === filtros.q) return undefined;
    const espera = setTimeout(() => cambiar('q', texto.trim(), { replace: true }), 300);
    return () => clearTimeout(espera);
    // `params` reinicia la espera: así no se pisa un filtro elegido mientras tanto.
  }, [texto, params]);

  const { data, error, loading } = useFetch(
    () => getGestos({ ...filtros, page }),
    [...Object.values(filtros), page, retry],
  );
  const categorias = useFetch(() => getCategorias(), [retry]);

  if (!loading && error?.status === 502) {
    return <ErrorStatusPage status={502} service="Ecogestos" onRetry={reintentar} />;
  }

  const limpiar = () => {
    setTexto('');
    setParams({});
  };
  const paginas = data ? Math.max(1, Math.ceil(data.total / (data.pageSize || PAGE_SIZE))) : 1;

  return (
    <section>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight">Catálogo de EcoGestos</h1>
          <p className="mt-2 max-w-2xl text-brand-title">
            Acciones concretas para reducir tu huella. Elige las que encajan contigo y crea tu plan.
          </p>
        </div>
        <Link to="/ecogestos/plan" className={botonPrincipal}>Ver mi plan</Link>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[16rem_minmax(0,1fr)] lg:items-start">
        <form
          role="search"
          aria-label="Buscar y filtrar"
          onSubmit={(event) => event.preventDefault()}
          className="rounded-2xl border border-line bg-white p-4"
        >
          <label className="block text-sm font-semibold">
            Buscar
            <input
              type="search"
              value={texto}
              onChange={(event) => setTexto(event.target.value)}
              placeholder="Nombre o tema"
              className={campo}
            />
          </label>
          <button
            type="button"
            aria-expanded={abiertos}
            aria-controls="ecogestos-filtros"
            onClick={() => setAbiertos((actual) => !actual)}
            className={`${botonSecundario} mt-3 w-full lg:!hidden`}
          >
            Filtros{activos > 0 && ` (${activos})`}
          </button>
          <div
            id="ecogestos-filtros"
            className={`${abiertos ? 'grid' : 'hidden'} mt-3 gap-3 sm:grid-cols-2 lg:grid lg:grid-cols-1`}
          >
            <Selector
              etiqueta="Categoría"
              todos="Todas"
              valor={filtros.categoria}
              opciones={(categorias.data?.items ?? []).map(({ nombre, total }) => ({
                valor: nombre,
                texto: `${nombre} (${total})`,
              }))}
              onChange={(valor) => cambiar('categoria', valor)}
            />
            <Selector etiqueta="Perfil" todos="Todos" valor={filtros.perfil} opciones={comoOpciones(PERFILES)} onChange={(valor) => cambiar('perfil', valor)} />
            <Selector etiqueta="Dificultad" todos="Todas" valor={filtros.dificultad} opciones={comoOpciones(DIFICULTADES)} onChange={(valor) => cambiar('dificultad', valor)} />
            <Selector etiqueta="Coste" todos="Todos" valor={filtros.coste} opciones={comoOpciones(COSTES)} onChange={(valor) => cambiar('coste', valor)} />
          </div>
          {categorias.error && !categorias.loading && (
            <p role="alert" className="mt-2 text-sm text-red-700">
              No se pudieron cargar las categorías.{' '}
              <button type="button" onClick={reintentar} className="underline">Reintentar</button>
            </p>
          )}
          {(activos > 0 || filtros.q) && (
            <button type="button" onClick={limpiar} className="mt-3 min-h-11 text-sm font-semibold text-brand-dark underline">
              Limpiar filtros
            </button>
          )}
        </form>

        <div aria-busy={loading}>
          <p role="status" className="text-sm text-brand-title">
            {loading ? 'Cargando EcoGestos…' : data && `${data.total} ${data.total === 1 ? 'resultado' : 'resultados'}`}
          </p>

          {!loading && error && <ErrorCarga error={error} onRetry={reintentar} />}
          {!data && loading && <Cargando>Preparando el catálogo…</Cargando>}

          {data?.items.length === 0 && !loading && (
            <Vacio titulo="Sin resultados">
              <p className="mt-1 text-brand-title">Prueba con otra búsqueda o quita algún filtro.</p>
              <button type="button" onClick={limpiar} className={`${botonSecundario} mt-4`}>Ver todo el catálogo</button>
            </Vacio>
          )}

          {data?.items.length > 0 && (
            <ul className="mt-3 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {data.items.map((gesto) => (
                <li key={gesto.codigo}>
                  <TarjetaGesto gesto={gesto} plan={plan} />
                </li>
              ))}
            </ul>
          )}

          {data && (paginas > 1 || page > 1) && (
            <nav aria-label="Paginación" className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button type="button" disabled={page <= 1 || loading} onClick={() => cambiar('page', page > 2 ? String(page - 1) : '')} className={botonSecundario}>
                Anterior
              </button>
              <span className="text-sm">Página {page} de {paginas}</span>
              <button type="button" disabled={page >= paginas || loading} onClick={() => cambiar('page', String(page + 1))} className={botonSecundario}>
                Siguiente
              </button>
            </nav>
          )}
        </div>
      </div>
    </section>
  );
}
