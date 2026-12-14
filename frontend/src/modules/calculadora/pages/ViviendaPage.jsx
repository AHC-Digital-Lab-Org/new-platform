import { useCalculadora } from '../CalculadoraContext.jsx';
import { Bloque, CampoNumero, MasOpciones, Opciones, Selector } from '../components/Campos.jsx';
import Paso from '../components/Paso.jsx';

const UNIDADES = {
  kWh_anual: 'kWh/año',
  m3_anual: 'm³/año',
  litros_anual: 'litros/año',
  kg_anual: 'kg/año',
  toneladas_anual: 't/año',
};

const CALEFACCION = [
  { id: 'gas', etiqueta: 'Gas natural', ayuda: 'Lo encontrarás en la factura del gas, en kWh o en m³.' },
  { id: 'gasoleo', etiqueta: 'Gasóleo', ayuda: 'Los litros que compraste en un año.' },
  { id: 'propano', etiqueta: 'Propano', ayuda: 'Cuenta las bombonas: cada una pesa unos 12,5 kg.' },
  { id: 'glp', etiqueta: 'Butano o GLP', ayuda: 'Litros o kilos en un año. Una bombona de butano pesa 12,5 kg.' },
  { id: 'pellets', etiqueta: 'Pellets', ayuda: 'Kilos o toneladas en un año.' },
  { id: 'carbon', etiqueta: 'Carbón', ayuda: 'Kilos o toneladas en un año.' },
];

export default function ViviendaPage() {
  const { formulario, actualizar, catalogo } = useCalculadora();
  const vivienda = formulario.vivienda;
  const unidadesDe = (fuente) => catalogo.data?.vivienda.fuentes.find(({ id }) => id === fuente)?.unidades ?? [vivienda.consumos[fuente].unidad];

  const cambiarConsumo = (fuente, cambio) => actualizar('vivienda', (actual) => ({
    ...actual,
    consumos: { ...actual.consumos, [fuente]: { ...actual.consumos[fuente], ...cambio } },
  }));

  const campoConsumo = (fuente, etiqueta, ayuda) => {
    const unidades = unidadesDe(fuente);
    return (
      <CampoNumero
        key={fuente}
        etiqueta={etiqueta}
        ayuda={ayuda}
        valor={vivienda.consumos[fuente].valor}
        onCambio={(valor) => cambiarConsumo(fuente, { valor })}
        unidad={UNIDADES[vivienda.consumos[fuente].unidad]}
        placeholder="0"
        max={1_000_000}
        junto={unidades.length > 1 && (
          <Selector
            etiqueta={<span className="sr-only">Unidad de {etiqueta.toLowerCase()}</span>}
            valor={vivienda.consumos[fuente].unidad}
            opciones={unidades.map((id) => ({ id, etiqueta: UNIDADES[id] }))}
            onCambio={(unidad) => cambiarConsumo(fuente, { unidad })}
            ancho="w-36"
          />
        )}
      />
    );
  };

  return (
    <Paso
      modulo="vivienda"
      titulo="Tu casa"
      intro="Sumamos la energía que gasta tu casa en un año y la repartimos entre quienes vivís en ella."
      nota="Para la luz usamos la media de la red eléctrica de tu país según Ember 2024, y para el gas y otros combustibles, los datos del Ministerio para la Transición Ecológica."
    >
      <Bloque titulo="¿Cuántas personas vivís en casa?" descripcion="Cuenta también a niñas y niños, porque el gasto se reparte entre todos.">
        <Opciones
          etiqueta={<span className="sr-only">Personas en la vivienda</span>}
          opciones={[...[1, 2, 3, 4, 5, 6].map((n) => ({ id: n, etiqueta: String(n) })), { id: 'mas', etiqueta: 'Más de 6' }]}
          valor={vivienda.personas > 6 ? 'mas' : vivienda.personas}
          onCambio={(personas) => actualizar('vivienda', { personas: personas === 'mas' ? 7 : personas })}
        />
        {vivienda.personas > 6 && (
          <Selector
            etiqueta="Número de personas"
            valor={vivienda.personas}
            opciones={Array.from({ length: 14 }, (_, i) => ({ id: i + 7, etiqueta: String(i + 7) }))}
            onCambio={(personas) => actualizar('vivienda', { personas: Number(personas) })}
            ancho="w-40"
          />
        )}
      </Bloque>

      <Bloque titulo="Electricidad" descripcion="Busca en tu factura la línea de consumo en kWh. Suma los últimos 12 meses, o multiplica una factura mensual por 12.">
        {campoConsumo('electricidad', 'Consumo de electricidad al año')}
        <Opciones
          etiqueta="¿De dónde sale el dato?"
          opciones={[{ id: 'factura', etiqueta: 'De mis facturas' }, { id: 'estimado', etiqueta: 'Es una estimación' }]}
          valor={vivienda.origenDato}
          onCambio={(origenDato) => actualizar('vivienda', { origenDato })}
          compacto
        />
      </Bloque>

      <Bloque titulo="Calefacción y agua caliente" descripcion="Marca lo que uses además de la luz. Si en casa todo funciona con electricidad, sáltate este apartado.">
        <Opciones
          etiqueta={<span className="sr-only">Fuentes de calefacción</span>}
          opciones={CALEFACCION.map(({ id, etiqueta }) => ({ id, etiqueta }))}
          valor={vivienda.calefaccion}
          onCambio={(calefaccion) => actualizar('vivienda', { calefaccion })}
          multiple
        />
        {CALEFACCION.filter(({ id }) => vivienda.calefaccion.includes(id))
          .map(({ id, etiqueta, ayuda }) => campoConsumo(id, `${etiqueta} al año`, ayuda))}
      </Bloque>

      <MasOpciones titulo="¿Tienes placas solares o una tarifa verde?">
        <CampoNumero
          etiqueta="Energía solar que te sobra y vendes a la red"
          ayuda="En Electricidad pon solo lo que compras a la red. Lo que te sobra lo mostramos aparte, como un ahorro aproximado."
          valor={vivienda.excedenteFotovoltaico}
          onCambio={(excedenteFotovoltaico) => actualizar('vivienda', { excedenteFotovoltaico })}
          unidad="kWh/año"
          max={200_000}
        />
        <CampoNumero
          etiqueta="CO₂ por kWh que indica tu compañía de luz"
          ayuda="Rellénalo solo si viene en tu contrato o tu factura. Lo usaremos para la luz de casa y para cargar el coche."
          valor={formulario.general.factorElectricoPersonalizado}
          onCambio={(factorElectricoPersonalizado) => actualizar('general', { factorElectricoPersonalizado })}
          unidad="kg CO₂e/kWh"
          max={2}
        />
      </MasOpciones>
    </Paso>
  );
}
