import { useEffect } from 'react';
import { PERIODOS, useCalculadora } from '../CalculadoraContext.jsx';
import { Bloque, CampoConPeriodo, CampoNumero, Interruptor, MasOpciones, Opciones, Selector } from '../components/Campos.jsx';
import Paso from '../components/Paso.jsx';

const OCUPACION = [
  { id: '1', etiqueta: 'Solo yo' },
  { id: '1.5', etiqueta: 'A veces con alguien' },
  { id: '2', etiqueta: '2 personas' },
  { id: '3', etiqueta: '3 personas' },
  { id: '4', etiqueta: '4 o más' },
];

const decimal = (numero) => numero?.toLocaleString('es-ES');

export default function TransportePage() {
  const { formulario, actualizar, catalogo } = useCalculadora();
  const { usaCoche, coche, usaMoto, moto, publico } = formulario.transporte;
  const opciones = catalogo.data?.transporte;
  const energia = opciones?.energias.find(({ id }) => id === coche.energia);
  const combustible = opciones?.combustiblesEnchufable.find(({ id }) => id === coche.combustibleTermico);

  const cambiar = (seccion, cambio) => actualizar('transporte', (actual) => ({ ...actual, [seccion]: { ...actual[seccion], ...cambio } }));

  // El consumo medio orientativo se usa si la persona no conoce el de su vehículo.
  useEffect(() => {
    if (!energia) return;
    if (coche.consumoOrientativo !== energia.consumoOrientativo || coche.consumoCombustibleOrientativo !== combustible?.consumoOrientativo) {
      cambiar('coche', { consumoOrientativo: energia.consumoOrientativo, consumoCombustibleOrientativo: combustible?.consumoOrientativo });
    }
  });

  const esElectrico = energia && energia.tipo !== 'liquido';

  return (
    <Paso
      modulo="transporte"
      titulo="Cómo te mueves"
      intro="Piensa en tus trayectos de siempre: al trabajo, a clase, a la compra o el fin de semana. Los aviones vienen en el siguiente paso."
      nota="Para el coche usamos los datos de 2024 del Ministerio para la Transición Ecológica. Para la moto, el transporte público y el taxi, los del Gobierno británico de 2025, que miden el CO₂ por persona y kilómetro."
    >
      <Bloque titulo="Coche">
        <Interruptor
          etiqueta="Voy en coche, sea mío, de la familia o compartido"
          descripcion="El taxi y el VTC van más abajo."
          activo={usaCoche}
          onCambio={(activo) => actualizar('transporte', { usaCoche: activo })}
        />
        {usaCoche && opciones && (
          <>
            <CampoConPeriodo
              etiqueta="Kilómetros en coche"
              ayuda="Cuenta solo los viajes en los que vas tú. Por ejemplo, si vives a 10 km del trabajo, entre ida y vuelta son unos 100 km a la semana."
              valor={coche.km}
              periodo={coche.periodo}
              periodos={PERIODOS}
              onValor={(km) => cambiar('coche', { km })}
              onPeriodo={(periodo) => cambiar('coche', { periodo })}
            />
            <Opciones
              etiqueta="¿Qué energía usa?"
              opciones={opciones.energias.map(({ id, etiqueta }) => ({ id, etiqueta }))}
              valor={coche.energia}
              onCambio={(nueva) => cambiar('coche', { energia: nueva, consumo: '' })}
              compacto
            />
            <CampoNumero
              etiqueta={coche.energia === 'hibrido_enchufable' ? 'Consumo en modo eléctrico' : 'Consumo medio'}
              ayuda={`Si no lo sabes, déjalo en blanco y usaremos un consumo medio de ${decimal(energia.consumoOrientativo)} ${energia.unidad}.`}
              valor={coche.consumo}
              placeholder={decimal(energia.consumoOrientativo)}
              onCambio={(consumo) => cambiar('coche', { consumo })}
              unidad={energia.unidad}
              max={energia.consumoMaximo}
            />
            <Opciones
              etiqueta="¿Con cuántas personas sueles ir?"
              ayuda="Las emisiones del coche se reparten entre quienes viajan."
              opciones={OCUPACION}
              valor={coche.ocupacion}
              onCambio={(ocupacion) => cambiar('coche', { ocupacion })}
              compacto
            />
            {coche.energia === 'hibrido_enchufable' && (
              <div className="grid gap-5 rounded-2xl bg-(--c-brote)/45 p-5">
                <CampoNumero
                  etiqueta="Parte de los kilómetros que haces en eléctrico"
                  valor={coche.porcentajeKmElectrico}
                  onCambio={(porcentajeKmElectrico) => cambiar('coche', { porcentajeKmElectrico })}
                  unidad="%"
                  max={100}
                />
                <Opciones
                  etiqueta="¿Qué usa cuando no va en eléctrico?"
                  opciones={opciones.combustiblesEnchufable.map(({ id, etiqueta }) => ({ id, etiqueta }))}
                  valor={coche.combustibleTermico}
                  onCambio={(combustibleTermico) => cambiar('coche', { combustibleTermico })}
                  compacto
                />
                <CampoNumero
                  etiqueta="Consumo cuando va con gasolina o diésel"
                  ayuda={`Si no lo sabes, usaremos ${decimal(combustible?.consumoOrientativo)} L/100 km.`}
                  valor={coche.consumoCombustible}
                  placeholder={decimal(combustible?.consumoOrientativo)}
                  onCambio={(consumoCombustible) => cambiar('coche', { consumoCombustible })}
                  unidad="L/100 km"
                  max={35}
                />
              </div>
            )}
            {esElectrico && (
              <MasOpciones titulo="¿Cómo cargas el coche?">
                <Selector
                  etiqueta="¿Cómo sabes cuánto gasta?"
                  valor={coche.origenConsumoElectrico}
                  opciones={[
                    { id: 'no_se', etiqueta: 'No lo sé, es aproximado' },
                    { id: 'vehiculo_ficha', etiqueta: 'Lo dice el coche o su ficha técnica' },
                    { id: 'contador_punto_carga', etiqueta: 'Lo mide el cargador' },
                  ]}
                  onCambio={(origenConsumoElectrico) => cambiar('coche', { origenConsumoElectrico })}
                  ancho="max-w-sm"
                />
                <Opciones
                  etiqueta="¿Ya contaste la carga en casa en la factura de luz del paso Vivienda?"
                  ayuda="Así no contamos dos veces la misma electricidad."
                  opciones={[{ id: 'no', etiqueta: 'No' }, { id: 'si', etiqueta: 'Sí, toda' }, { id: 'parcial', etiqueta: 'Una parte' }]}
                  valor={coche.cargaIncluidaVivienda}
                  onCambio={(cargaIncluidaVivienda) => cambiar('coche', { cargaIncluidaVivienda })}
                  compacto
                />
                {coche.cargaIncluidaVivienda === 'parcial' && (
                  <CampoNumero
                    etiqueta="Qué parte de la carga ya contaste"
                    valor={coche.porcentajeCargaIncluida}
                    onCambio={(porcentajeCargaIncluida) => cambiar('coche', { porcentajeCargaIncluida })}
                    unidad="%"
                    max={100}
                  />
                )}
              </MasOpciones>
            )}
          </>
        )}
      </Bloque>

      <Bloque titulo="Moto">
        <Interruptor
          etiqueta="Uso moto, ciclomotor o escúter"
          activo={usaMoto}
          onCambio={(activo) => actualizar('transporte', { usaMoto: activo })}
        />
        {usaMoto && opciones && (
          <>
            <CampoConPeriodo
              etiqueta="Kilómetros en moto"
              valor={moto.km}
              periodo={moto.periodo}
              periodos={PERIODOS}
              onValor={(km) => cambiar('moto', { km })}
              onPeriodo={(periodo) => cambiar('moto', { periodo })}
            />
            <Opciones
              etiqueta="Tipo de moto"
              opciones={opciones.motos}
              valor={moto.tipo}
              onCambio={(tipo) => cambiar('moto', { tipo })}
              compacto
            />
          </>
        )}
      </Bloque>

      <Bloque
        titulo="Transporte público y taxi"
        descripcion="Pon más o menos los kilómetros que haces en cada uno. Deja en blanco lo que no uses."
        accion={(
          <Opciones
            etiqueta={<span className="sr-only">Periodo de los kilómetros</span>}
            opciones={Object.entries(PERIODOS).map(([id, { etiqueta }]) => ({ id, etiqueta }))}
            valor={publico.periodo}
            onCambio={(periodo) => cambiar('publico', { periodo })}
            compacto
          />
        )}
      >
        {opciones && (
          <div className="grid gap-5 sm:grid-cols-2">
            {opciones.modosPublicos.map(({ id, etiqueta }) => (
              <CampoNumero
                key={id}
                etiqueta={etiqueta}
                valor={publico[id]}
                onCambio={(km) => cambiar('publico', { [id]: km })}
                unidad={PERIODOS[publico.periodo].corto}
                ancho="w-full"
              />
            ))}
          </div>
        )}
        {opciones && publico.tren && (
          <Selector
            etiqueta="Tipo de tren"
            valor={publico.tipoTren}
            opciones={opciones.tiposTren}
            onCambio={(tipoTren) => cambiar('publico', { tipoTren })}
            ancho="max-w-sm"
          />
        )}
      </Bloque>
    </Paso>
  );
}
