import React, { useEffect, useState } from 'react';
import { Target, Sparkles, Check, HelpCircle, Users, Vote, AlertTriangle } from 'lucide-react';
import { ICandidato } from './ComparadorView';

interface IPropuestaFiltro {
  id: string;
  texto: string;
  ejeId: string;
  ejeNombre: string;
  candidatoId: string;
  candidatoNombre: string;
  partido: string;
  fotoUrl: string;
}

interface IMatrizProps {
  alFinalizarTest?: (candidatoId: string) => void;
}

export const MatrizView: React.FC<IMatrizProps> = (props) => {
  const [candidatos, setCandidatos] = useState<ICandidato[]>([]);
  const [propuestasAplanadas, setPropuestasAplanadas] = useState<IPropuestaFiltro[]>([]);
  const [propuestasSeleccionadas, setPropuestasSeleccionadas] = useState<string[]>([]);
  const [ejeFiltro, setEjeFiltro] = useState<string>('todos');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [revelados, setRevelados] = useState<Record<string, boolean>>({});

  // Controladores del Modal de Afinidad Presidencial
  const [mostrarModalResultado, setMostrarModalResultado] = useState<boolean>(false);
  const [modalCandidato, setModalCandidato] = useState<ICandidato | null>(null);
  const [modalPorcentaje, setModalPorcentaje] = useState<number>(0);
  const [testCompletadoEmitido, setTestCompletadoEmitido] = useState<boolean>(false);

  // Control de Límite de 3 propuestas por sector
  const [sectorLimiteAlcanzado, setSectorLimiteAlcanzado] = useState<string | null>(null);

  const ejes = [
    { id: 'todos', nombre: 'Todos los Sectores' },
    { id: 'economia', nombre: 'Economía y Empleo' },
    { id: 'seguridad', nombre: 'Seguridad' },
    { id: 'justicia', nombre: 'Justicia y Ley' },
    { id: 'salud', nombre: 'Salud y Bienestar' },
    { id: 'educacion', nombre: 'Educación y Oportunidades' },
    { id: 'ambiente', nombre: 'Medio Ambiente y Agro' }
  ];

  useEffect(() => {
    const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:3001';
    fetch(`${API_URL}/api/candidatos`)
      .then((res) => res.json())
      .then((data: ICandidato[]) => {
        setCandidatos(data);
        
        // Aplanar propuestas para el cuestionario
        const listado: IPropuestaFiltro[] = [];
        data.forEach(c => {
          c.propuestas.forEach(p => {
            p.puntos_clave.forEach((punto, index) => {
              listado.push({
                id: `${c._id}_${p.eje_id}_${index}`,
                texto: punto,
                ejeId: p.eje_id,
                ejeNombre: p.eje_nombre,
                candidatoId: c._id,
                candidatoNombre: c.nombre,
                partido: c.partido,
                fotoUrl: c.foto_url
              });
            });
          });
        });

        // Barajar de forma aleatoria las propuestas para evitar sesgos de posición
        const listadoBarajado = listado.sort(() => Math.random() - 0.5);
        setPropuestasAplanadas(listadoBarajado);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setIsLoading(false);
      });
  }, []);

  const toggleSeleccionPropuesta = (id: string) => {
    const propuestaClickeada = propuestasAplanadas.find(p => p.id === id);
    if (!propuestaClickeada) return;

    const sectorId = propuestaClickeada.ejeId;
    const esDeseleccion = propuestasSeleccionadas.includes(id);

    let nuevasSeleccionadas: string[];
    if (esDeseleccion) {
      nuevasSeleccionadas = propuestasSeleccionadas.filter(p => p !== id);
      // Ocultar revelación si se deselecciona
      setRevelados(prev => ({ ...prev, [id]: false }));
    } else {
      // Contar cuántas propuestas del mismo sector están ya seleccionadas
      const seleccionadasEnSector = propuestasAplanadas.filter(p => 
        propuestasSeleccionadas.includes(p.id) && p.ejeId === sectorId
      );

      // Si ya hay 3 seleccionadas en este sector, denegar selección adicional y mostrar advertencia modal
      if (seleccionadasEnSector.length >= 3) {
        setSectorLimiteAlcanzado(propuestaClickeada.ejeNombre);
        return;
      }

      nuevasSeleccionadas = [...propuestasSeleccionadas, id];
      // Auto-revelar si se selecciona
      setRevelados(prev => ({ ...prev, [id]: true }));
    }
    setPropuestasSeleccionadas(nuevasSeleccionadas);

    // Verificar si se han seleccionado propuestas en TODOS los 6 sectores temáticos
    if (nuevasSeleccionadas.length > 0 && !testCompletadoEmitido) {
      const sectoresVotados = propuestasAplanadas
        .filter(p => nuevasSeleccionadas.includes(p.id))
        .map(p => p.ejeId);
      const unicosSectoresVotados = Array.from(new Set(sectoresVotados));

      // Si los 6 sectores temáticos tienen al menos una propuesta votada
      if (unicosSectoresVotados.length === 6) {
        const afinidades = candidatos.map(c => {
          const seleccionadasDeCandidato = propuestasAplanadas.filter(p => 
            nuevasSeleccionadas.includes(p.id) && p.candidatoId === c._id
          );
          const porcentaje = nuevasSeleccionadas.length === 0 ? 0 : Math.round((seleccionadasDeCandidato.length / nuevasSeleccionadas.length) * 100);
          return { candidato: c, porcentaje };
        });

        // Ordenar de mayor a menor porcentaje de coincidencia
        afinidades.sort((a, b) => b.porcentaje - a.porcentaje);

        if (afinidades.length > 0) {
          const ganador = afinidades[0];
          setModalCandidato(ganador.candidato);
          setModalPorcentaje(ganador.porcentaje);
          // Transición suave: Esperamos 600ms para permitir ver el check y la revelación del candidato de la tarjeta pulsada
          setTimeout(() => {
            setMostrarModalResultado(true);
          }, 600);
          setTestCompletadoEmitido(true); // Evitar disparar el modal en bucle ante clicks posteriores
        }
      }
    }
  };

  const toggleRevelarCandidato = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Evitar seleccionar/deseleccionar al hacer clic en revelar
    setRevelados(prev => ({ ...prev, [id]: !prev[id] }));
  };

  /**
   * Calcula el porcentaje de afinidad para cada candidato
   */
  const calcularAfinidad = (candidatoId: string): number => {
    if (propuestasSeleccionadas.length === 0) return 0;

    // Contar cuántas propuestas seleccionadas pertenecen a este candidato
    const seleccionadasDeCandidato = propuestasAplanadas.filter(p => 
      propuestasSeleccionadas.includes(p.id) && p.candidatoId === candidatoId
    );

    return Math.round((seleccionadasDeCandidato.length / propuestasSeleccionadas.length) * 100);
  };

  // Filtrar las propuestas visibles en pantalla
  const propuestasVisibles = propuestasAplanadas.filter(p => 
    ejeFiltro === 'todos' || p.ejeId === ejeFiltro
  );

  return (
    <div className="space-y-10 animate-fade-in">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-sm font-medium">
          <Target className="w-4 h-4 animate-pulse" />
          Test de Brújula Electoral: Afinidad por Propuestas
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-white via-gray-100 to-gray-400 bg-clip-text text-transparent font-sans">
          ¿Con quién coincides realmente?
        </h1>
        <p className="text-gray-400 text-lg leading-relaxed">
          Selecciona las propuestas de gobierno reales de FEDe con las que estés de acuerdo. **Evalúa libremente según tu criterio**: calcularemos tu afinidad libre de simpatías políticas partidistas.
        </p>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-400 font-medium">Cargando base de propuestas...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Panel Lateral Izquierdo: Resultados de Afinidad Animados */}
          <div className="lg:col-span-1 space-y-6">
            <div className="glass-panel rounded-3xl p-6 space-y-6 border border-brand-border sticky top-24">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Users className="w-5.5 h-5.5 text-amber-500" />
                  Tu Afinidad en Tiempo Real
                </h3>
                <span className="text-xs font-black text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-lg">
                  {propuestasSeleccionadas.length} Votos
                </span>
              </div>

              <div className="border-t border-brand-border/40"></div>

              {propuestasSeleccionadas.length === 0 ? (
                <div className="py-8 text-center text-gray-500 text-sm space-y-4">
                  <div className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center mx-auto text-gray-600">
                    <HelpCircle className="w-5 h-5" />
                  </div>
                  <p className="max-w-[200px] mx-auto">
                    Selecciona al menos una propuesta de la lista de la derecha para calcular tu nivel de coincidencia.
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5 max-h-[68vh] overflow-y-auto pr-1 no-scrollbar">
                  {candidatos
                    .map(c => ({ candidato: c, porcentaje: calcularAfinidad(c._id) }))
                    .sort((a, b) => b.porcentaje - a.porcentaje)
                    .map(({ candidato, porcentaje }) => (
                      <div
                        key={candidato._id}
                        className="flex items-center justify-between p-2.5 rounded-2xl border border-brand-border/50 bg-brand-dark/30 hover:border-blue-500/40 transition-all duration-300"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={candidato.foto_url}
                            alt={candidato.nombre}
                            className="w-10 h-10 rounded-full object-cover shadow-md border-2 border-gray-200"
                          />
                          <div>
                            <h4 className="font-black text-white text-xs leading-tight">{candidato.nombre}</h4>
                            <p className="text-[9px] font-bold text-amber-500 uppercase tracking-wide">{candidato.partido}</p>
                          </div>
                        </div>

                        {/* Medidor Radial Compacto y Sinuoso */}
                        <div className="relative w-10 h-10 flex items-center justify-center shrink-0">
                          <svg className="w-full h-full transform -rotate-90">
                            <circle cx="20" cy="20" r="17" fill="transparent" className="stroke-brand-border/60" stroke-width="2.5" />
                            <circle
                              cx="20"
                              cy="20"
                              r="17"
                              fill="transparent"
                              className="stroke-blue-500 transition-all duration-1000 ease-out"
                              stroke-width="2.5"
                              strokeDasharray={107}
                              strokeDashoffset={107 - (107 * porcentaje) / 100}
                            />
                          </svg>
                          <span className="absolute text-[9px] font-black text-white">{porcentaje}%</span>
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </div>
          </div>

          {/* Panel Derecho Principal: Banco de Propuestas Filtrable y Seleccionable */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Filtros de Categorías */}
            <div className="glass-panel rounded-3xl p-4 border border-brand-border overflow-x-auto flex gap-2 no-scrollbar">
              {ejes.map(eje => {
                const esActivo = ejeFiltro === eje.id;
                return (
                  <button
                    key={eje.id}
                    onClick={() => setEjeFiltro(eje.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold shrink-0 transition-all duration-200 ${
                      esActivo
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                        : 'bg-brand-card/40 text-gray-400 hover:bg-brand-card/80 hover:text-gray-200'
                    }`}
                  >
                    {eje.nombre}
                  </button>
                );
              })}
            </div>



            {/* Listado de Tarjetas de Propuestas */}
            <div className="space-y-4">
              {propuestasVisibles.map((prop) => {
                const esSeleccionado = propuestasSeleccionadas.includes(prop.id);
                const esRevelado = revelados[prop.id] || esSeleccionado; // Auto-revelar si se selecciona
                
                return (
                  <div
                    key={prop.id}
                    onClick={() => toggleSeleccionPropuesta(prop.id)}
                    className={`glass-panel rounded-3xl p-5 border text-left cursor-pointer transition-all duration-300 flex items-start gap-4 ${
                      esSeleccionado
                        ? 'border-blue-500 bg-blue-950/10 shadow-[0_0_15px_-4px_rgba(59,130,246,0.3)]'
                        : 'border-brand-border bg-brand-card/40 hover:border-gray-700'
                    }`}
                  >
                    {/* Checkbox circular custom */}
                    <div className="shrink-0 mt-1">
                      <div className={`w-6 h-6 rounded-full border flex items-center justify-center transition-all duration-200 ${
                        esSeleccionado
                          ? 'border-blue-500 bg-blue-600 text-white'
                          : 'border-brand-border bg-brand-dark/40 text-transparent hover:border-gray-500'
                      }`}>
                        {esSeleccionado && <Check className="w-4 h-4" />}
                      </div>
                    </div>

                    {/* Contenido Propuesta */}
                    <div className="space-y-3 flex-grow">
                      <div className="flex justify-between items-center gap-2">
                        <span className="text-[10px] font-black text-amber-500 uppercase tracking-widest bg-amber-500/10 px-2 py-0.5 border border-amber-500/20 rounded-md">
                          {prop.ejeNombre}
                        </span>
                        
                        {/* Botón Revelar */}
                        {!esSeleccionado && (
                          <button
                            onClick={(e) => toggleRevelarCandidato(prop.id, e)}
                            className="text-[10px] text-gray-500 hover:text-gray-300 font-semibold underline underline-offset-2 flex items-center gap-1"
                          >
                            <HelpCircle className="w-3.5 h-3.5" />
                            {revelados[prop.id] ? 'Ocultar Candidato' : 'Ver Candidato'}
                          </button>
                        )}
                      </div>

                      <p className="text-sm md:text-base font-medium text-gray-200 leading-relaxed">
                        "{prop.texto}"
                      </p>

                      {/* Caja de Revelación / Identidad */}
                      {esRevelado && (
                        <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-brand-dark/40 border border-brand-border/60 animate-fade-in">
                          <img
                            src={prop.fotoUrl}
                            alt={prop.candidatoNombre}
                            className="w-10 h-10 rounded-full object-cover shadow-md border-2 border-gray-200"
                          />
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="text-xs font-black text-white">{prop.candidatoNombre}</span>
                              {esSeleccionado && (
                                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-blue-500/15 text-blue-400 border border-blue-500/20">
                                  Coincidencia
                                </span>
                              )}
                            </div>
                            <p className="text-[9px] font-bold text-amber-500 uppercase tracking-wide">{prop.partido}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          
        </div>
      )}

      {/* Modal de Afinidad Presidencial */}
      {mostrarModalResultado && modalCandidato && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#0B0F19]/85 backdrop-blur-md p-4 pt-16 md:pt-24 animate-fade-in">
          {/* Card del Modal */}
          <div className="glass-panel rounded-3xl p-8 md:p-10 border border-blue-500/40 bg-[#0B0F19]/95 max-w-lg w-full text-center space-y-6 relative overflow-hidden shadow-[0_0_50px_-10px_rgba(59,130,246,0.4)] animate-scale-up">
            
            {/* Efecto de luz superior */}
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="space-y-2">
              <div className="inline-flex p-3 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 mb-2">
                <Sparkles className="w-6 h-6 animate-pulse" />
              </div>
              <h3 className="text-2xl font-black text-white">¡Brújula Electoral Completada!</h3>
              <p className="text-gray-400 text-sm max-w-sm mx-auto">
                Has evaluado propuestas en todos los sectores. Según tus selecciones de propuestas de gobierno, tu mayor afinidad programática es con:
              </p>
            </div>

            {/* Perfil del Candidato Afín */}
            <div className="space-y-4 py-2">
              <div className="relative w-28 h-28 mx-auto">
                <img
                  src={modalCandidato.foto_url}
                  alt={modalCandidato.nombre}
                  className="w-28 h-28 rounded-full object-cover border-4 border-blue-500 shadow-2xl"
                />
                <span className="absolute -bottom-1.5 -right-1.5 bg-blue-600 text-white rounded-full p-2 border-2 border-[#0B0F19] text-xs font-black shadow-md flex items-center justify-center min-w-[36px] h-[36px]">
                  {modalPorcentaje}%
                </span>
              </div>
              <div>
                <h4 className="text-xl font-extrabold text-white">{modalCandidato.nombre}</h4>
                <p className="text-xs font-bold text-amber-500 uppercase tracking-widest">{modalCandidato.partido}</p>
              </div>
            </div>

            <div className="border-t border-brand-border/40 w-full my-2"></div>

            {/* Botones de Acción */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => {
                  setMostrarModalResultado(false);
                  if (props.alFinalizarTest) {
                    props.alFinalizarTest(modalCandidato._id);
                  }
                }}
                className="flex-1 py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm transition-all duration-200 shadow-md shadow-blue-600/25 flex items-center justify-center gap-2"
              >
                <Vote className="w-4 h-4" />
                Ver propuestas completas
              </button>
              <button
                onClick={() => setMostrarModalResultado(false)}
                className="flex-1 py-3 px-4 rounded-xl border border-brand-border bg-brand-dark/30 hover:bg-brand-border/40 text-gray-300 font-bold text-sm transition-all duration-200"
              >
                Seguir explorando
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Modal de Advertencia de Límite de Sector */}
      {sectorLimiteAlcanzado && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#0B0F19]/85 backdrop-blur-md p-4 pt-24 md:pt-32 animate-fade-in">
          {/* Card del Modal */}
          <div className="glass-panel rounded-3xl p-8 md:p-10 border border-amber-500/30 bg-[#0B0F19]/95 max-w-md w-full text-center space-y-6 relative overflow-hidden shadow-[0_0_50px_-10px_rgba(245,158,11,0.25)] animate-scale-up">
            
            {/* Efecto de luz superior */}
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-48 h-48 bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>

            <div className="space-y-3">
              <div className="inline-flex p-3 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20 mb-2">
                <AlertTriangle className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-black text-white">¡Límite de Selección!</h3>
              <p className="text-xs font-bold text-amber-500 uppercase tracking-widest leading-none">
                Sector: {sectorLimiteAlcanzado}
              </p>
              <p className="text-gray-400 text-sm leading-relaxed max-w-xs mx-auto">
                Para garantizar la objetividad en tu resultado, puedes seleccionar un **máximo de 3 propuestas de gobierno** por sector.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-brand-dark/30 border border-brand-border/40 text-left text-xs text-gray-400 leading-relaxed">
              Si deseas agregar esta propuesta, primero debes deseleccionar alguna de las propuestas marcadas en el sector de <strong>{sectorLimiteAlcanzado}</strong>.
            </div>

            <div className="border-t border-brand-border/40 w-full my-2"></div>

            {/* Botón de Acción */}
            <button
              onClick={() => setSectorLimiteAlcanzado(null)}
              className="w-full py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-brand-dark font-black text-sm transition-all duration-200 shadow-md shadow-amber-500/20"
            >
              Entendido
            </button>

          </div>
        </div>
      )}
    </div>
  );
};
export default MatrizView;
