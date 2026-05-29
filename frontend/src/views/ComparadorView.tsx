import React, { useEffect, useState } from 'react';
import { 
  BookOpen, 
  Sparkles, 
  FileText, 
  CheckCircle2, 
  ChevronRight, 
  Shield,
  Scale,
  Heart,
  GraduationCap,
  Leaf 
} from 'lucide-react';

export interface IPropuesta {
  eje_id: string;
  eje_nombre: string;
  resumen_ejecutivo: string;
  puntos_clave: string[];
}

export interface ICandidato {
  _id: string;
  nombre: string;
  partido: string;
  foto_url: string;
  biografia: string;
  programa_oficial_url: string;
  propuestas: IPropuesta[];
}

interface IComparadorProps {
  candidatoFocoId?: string | null;
  setCandidatoFocoId?: (id: string | null) => void;
}

export const ComparadorView: React.FC<IComparadorProps> = (props) => {
  const [candidatos, setCandidatos] = useState<ICandidato[]>([]);
  const [seleccionadoId, setSeleccionadoId] = useState<string | null>(null);
  const [ejeActivo, setEjeActivo] = useState<string>('economia');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Ejes temáticos oficiales e integrados al 100% con la base de datos
  const ejesTematicos = [
    { id: 'economia', nombre: 'Economía y Empleo', icon: BookOpen },
    { id: 'seguridad', nombre: 'Seguridad', icon: Shield },
    { id: 'justicia', nombre: 'Justicia y Ley', icon: Scale },
    { id: 'salud', nombre: 'Salud y Bienestar', icon: Heart },
    { id: 'educacion', nombre: 'Educación y Oportunidades', icon: GraduationCap },
    { id: 'ambiente', nombre: 'Medio Ambiente y Agro', icon: Leaf },
  ];

  // Escuchar si se ha completado el test electoral y hay un candidato foco
  useEffect(() => {
    if (props.candidatoFocoId && candidatos.length > 0) {
      setSeleccionadoId(props.candidatoFocoId);
      // Limpiar foco para permitir que el usuario vuelva a elegir libremente
      if (props.setCandidatoFocoId) {
        props.setCandidatoFocoId(null);
      }
    }
  }, [props.candidatoFocoId, candidatos]);

  useEffect(() => {
    const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:3001';
    fetch(`${API_URL}/api/candidatos`)
      .then((res) => {
        if (!res.ok) throw new Error('Error al obtener candidatos');
        return res.json();
      })
      .then((data: ICandidato[]) => {
        setCandidatos(data);
        // Seleccionar el primer candidato por defecto para inicializar la vista de detalle
        if (data.length > 0) {
          setSeleccionadoId(prev => prev || data[0]._id);
        }
        setIsLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError('No se pudo establecer conexión con el servidor. Por favor verifica que el backend esté encendido.');
        setIsLoading(false);
      });
  }, []);

  const toggleSeleccion = (id: string) => {
    setSeleccionadoId(id);
  };

  // Candidato seleccionado actualmente para renderizar en detalle
  const candidatoActivo = candidatos.find((c) => c._id === seleccionadoId);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Encabezado Principal */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-sm font-medium">
          <Sparkles className="w-4 h-4 animate-pulse" />
          Fase Pre-Electoral: Contraste Informado
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-white via-gray-100 to-gray-400 bg-clip-text text-transparent font-sans">
          Propuestas de Gobierno
        </h1>
        <p className="text-gray-400 text-lg leading-relaxed">
          Selecciona un candidato y navega por sus propuestas explicativas por sector temático para conocer en detalle su visión para Colombia.
        </p>
      </div>

      {error && (
        <div className="p-4 rounded-xl border border-red-500/20 bg-red-500/10 text-red-400 text-center max-w-2xl mx-auto">
          {error}
        </div>
      )}

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-400 font-medium">Cargando candidatos oficiales...</p>
        </div>
      ) : (
        <>
          {/* Selector de Candidatos Tarjetas */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-200 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500"></span>
              1. Selecciona el candidato a consultar
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {candidatos.map((c) => {
                const estaSeleccionado = seleccionadoId === c._id;
                return (
                  <button
                    key={c._id}
                    onClick={() => toggleSeleccion(c._id)}
                    className={`flex items-center gap-4 p-4 rounded-2xl border text-left transition-all duration-300 ${
                      estaSeleccionado
                        ? 'border-blue-500 bg-blue-950/20 shadow-[0_0_15px_-3px_rgba(59,130,246,0.3)]'
                        : 'border-brand-border bg-brand-card/40 hover:border-gray-700'
                    }`}
                  >
                    <div className="relative shrink-0">
                      <img
                        src={c.foto_url}
                        alt={c.nombre}
                        className="w-16 h-16 rounded-full object-cover shadow-md border-2 border-gray-200"
                      />
                      {estaSeleccionado && (
                        <span className="absolute -top-1.5 -right-1.5 bg-blue-500 text-white rounded-full p-0.5">
                          <CheckCircle2 className="w-4 h-4 fill-blue-500" />
                        </span>
                      )}
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-bold text-white text-xs leading-snug">{c.nombre}</h3>
                      <p className="text-[9px] font-bold text-amber-500 uppercase tracking-wide">{c.partido}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selector de Ejes Temáticos */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-200 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500"></span>
              2. Elige el sector temático
            </h2>
            <div className="flex flex-wrap gap-2 border-b border-brand-border/60 pb-3">
              {ejesTematicos.map((eje) => {
                const IconComponent = eje.icon;
                const esActivo = ejeActivo === eje.id;
                return (
                  <button
                    key={eje.id}
                    onClick={() => setEjeActivo(eje.id)}
                    className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium transition-all duration-200 text-sm ${
                      esActivo
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                        : 'bg-brand-card/50 text-gray-400 hover:bg-brand-card hover:text-gray-200'
                    }`}
                  >
                    <IconComponent className="w-4 h-4" />
                    {eje.nombre}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tarjeta de Detalle del Candidato y Propuesta Ampliada */}
          {candidatoActivo && (
            <div className="space-y-4 animate-fade-in">
              <div className="glass-panel rounded-3xl p-6 md:p-10 border border-brand-border bg-brand-card/25 shadow-2xl transition-all duration-300 w-full max-w-5xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                  
                  {/* Columna Izquierda: Perfil del Candidato (Col-span 4) */}
                  <div className="lg:col-span-4 flex flex-col justify-between space-y-6 border-b lg:border-b-0 lg:border-r border-brand-border/40 pb-6 lg:pb-0 lg:pr-8">
                    <div className="space-y-4">
                      {/* Foto grande con bordes redondeados y sombra */}
                      <div className="relative group overflow-hidden rounded-2xl border border-brand-border shadow-lg aspect-square max-w-[200px] mx-auto lg:max-w-none">
                        <img
                          src={candidatoActivo.foto_url}
                          alt={candidatoActivo.nombre}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      
                      <div className="text-center lg:text-left space-y-2">
                        <h3 className="text-2xl font-black text-white leading-tight">{candidatoActivo.nombre}</h3>
                        <span className="inline-block text-xs font-black text-amber-500 uppercase tracking-widest bg-amber-500/10 px-3 py-1 border border-amber-500/20 rounded-lg">
                          {candidatoActivo.partido}
                        </span>
                        <p className="text-sm text-gray-400 leading-relaxed font-normal pt-2 text-justify">
                          {candidatoActivo.biografia}
                        </p>
                      </div>
                    </div>

                    {/* Descargar Programa Completo */}
                    <a
                      href={candidatoActivo.programa_oficial_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl border border-brand-border bg-brand-dark/40 text-gray-300 text-xs font-bold hover:bg-brand-border/60 hover:text-white transition-all duration-200 shadow-sm"
                    >
                      <FileText className="w-4 h-4 text-gray-400" />
                      Descargar Programa Completo (PDF)
                    </a>
                  </div>

                  {/* Columna Derecha: Propuestas del Sector Temático (Col-span 8) */}
                  <div className="lg:col-span-8 flex flex-col justify-between space-y-6 lg:pl-4">
                    {(() => {
                      const propuesta = candidatoActivo.propuestas.find((p) => p.eje_id === ejeActivo);
                      
                      return propuesta ? (
                        <div className="space-y-6 flex-grow">
                          
                          {/* Cabecera de la propuesta */}
                          <div className="flex items-center gap-3">
                            <span className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
                              {(() => {
                                const EjeIcon = ejesTematicos.find(e => e.id === ejeActivo)?.icon || BookOpen;
                                return <EjeIcon className="w-6 h-6" />;
                              })()}
                            </span>
                            <div>
                              <h4 className="text-xs font-black text-blue-400 uppercase tracking-widest">
                                Sector Temático
                              </h4>
                              <h3 className="text-xl font-extrabold text-white">
                                {propuesta.eje_nombre}
                              </h3>
                            </div>
                          </div>

                          <div className="border-t border-brand-border/40 w-full my-4"></div>

                          {/* Resumen Ejecutivo */}
                          <div className="space-y-2">
                            <h4 className="text-xs font-black text-amber-500 uppercase tracking-widest flex items-center gap-1.5">
                              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                              Resumen de Iniciativa
                            </h4>
                            <p className="text-gray-200 text-base leading-relaxed italic bg-brand-dark/40 p-4.5 rounded-2xl border border-brand-border/30 shadow-inner">
                              "{propuesta.resumen_ejecutivo}"
                            </p>
                          </div>

                          {/* Plan de Acción Detallado */}
                          <div className="space-y-3">
                            <h4 className="text-xs font-black text-blue-400 uppercase tracking-widest">
                              Propuesta Completa y Plan de Gobierno
                            </h4>
                            <div className="p-5 rounded-2xl bg-brand-dark/20 border border-brand-border/30">
                              <ul className="space-y-4">
                                {propuesta.puntos_clave.map((punto, index) => (
                                  <li key={index} className="flex items-start gap-3 text-gray-300 text-sm md:text-base leading-relaxed">
                                    <ChevronRight className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                                    <span>{punto}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                          
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center py-20 text-center text-gray-500 space-y-3">
                          <BookOpen className="w-10 h-10 text-gray-600 animate-pulse" />
                          <p className="italic text-sm">
                            El candidato no ha registrado propuestas específicas para este eje.
                          </p>
                        </div>
                      );
                    })()}
                  </div>

                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ComparadorView;
