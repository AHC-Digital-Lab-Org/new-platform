import { useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { useCalculadora } from '../CalculadoraContext.jsx';
import { Selector } from '../components/Campos.jsx';
import Escena, { IconoPaso } from '../components/Escena.jsx';
import { botonPrincipal, botonSecundario } from '../components/Paso.jsx';
import { useRutasPasos } from '../components/StepProgress.jsx';

const QUE_NECESITAS = [
  { paso: 'vivienda', titulo: 'Tu casa', texto: 'Tus facturas de luz y gas del último año.' },
  { paso: 'transporte', titulo: 'Cómo te mueves', texto: 'Cuántos kilómetros haces más o menos a la semana.' },
  { paso: 'vuelos', titulo: 'Tus vuelos', texto: 'Adónde volaste el último año y cuántas veces.' },
  { paso: 'productos', titulo: 'Lo que consumes', texto: 'Lo que sueles gastar en comida, ropa y ocio.' },
];

export default function BienvenidaPage() {
  const { catalogo, formulario, visitados, actualizar, reiniciar } = useCalculadora();
  const { rutaDe } = useRutasPasos();
  const tituloRef = useRef(null);
  useEffect(() => tituloRef.current?.focus(), []);

  return (
    <article className="entrada-paso mt-8">
      <div className="grid overflow-hidden rounded-[2rem] bg-(--c-superficie) shadow-(--c-sombra) lg:grid-cols-[1.1fr_1fr]">
        <div className="p-5 sm:p-10">
          <h1 ref={tituloRef} tabIndex={-1} className="titular text-3xl min-[380px]:text-4xl leading-[1.05] font-semibold sm:text-5xl focus:outline-none">
            ¿Cuánto pesa tu día a día en el planeta?
          </h1>
          <p className="mt-5 max-w-prose text-lg text-(--c-tinta-suave)">
            Responde unas preguntas sobre tu casa, cómo te mueves y lo que compras. En unos minutos sabrás cuánto CO₂ generas al año
            y qué pequeños cambios lo reducen más.
          </p>

          <div className="mt-8 flex flex-wrap items-end gap-4">
            {catalogo.data ? (
              <Selector
                etiqueta="País en el que vives"
                ayuda="Así usamos la electricidad de tu país y te comparamos con su media."
                valor={formulario.general.pais}
                opciones={catalogo.data.paises.map(({ id, nombre }) => ({ id, etiqueta: nombre }))}
                onCambio={(pais) => actualizar('general', { pais })}
              />
            ) : (
              <p className="text-sm text-(--c-tinta-suave)" role="status">
                {catalogo.error ? 'No hemos podido cargar la calculadora. Recarga la página en unos segundos.' : 'Preparando la calculadora…'}
              </p>
            )}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to={rutaDe('vivienda')} className={botonPrincipal}>
              {visitados.length ? 'Seguir donde lo dejé' : 'Empezar'}
            </Link>
            {visitados.length > 0 && (
              <button type="button" onClick={reiniciar} className={botonSecundario}>Empezar de cero</button>
            )}
          </div>
          <p className="mt-4 text-sm text-(--c-tinta-suave)">
            Tus respuestas no salen de este navegador y se borran al cerrar la pestaña.
          </p>
        </div>
        <div className="h-40 bg-(--c-cielo) sm:h-56 lg:h-full">
          <Escena paso="bienvenida" anclarAbajo />
        </div>
      </div>

      <section className="mt-12" aria-labelledby="que-necesitas">
        <h2 id="que-necesitas" className="titular text-2xl font-semibold">Te ayudará tener a mano</h2>
        <p className="mt-1 text-(--c-tinta-suave)">Si no sabes algún dato, pon un cálculo aproximado. En cada paso te damos pistas.</p>
        <ol className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {QUE_NECESITAS.map(({ paso, titulo, texto }) => (
            <li key={paso} className="flex gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-(--c-brote) text-(--c-bosque)">
                <IconoPaso paso={paso} />
              </span>
              <div>
                <h3 className="font-semibold">{titulo}</h3>
                <p className="mt-0.5 text-sm text-(--c-tinta-suave)">{texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </article>
  );
}
