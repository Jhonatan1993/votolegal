import React, { useState } from 'react';
import { useWebSocket } from '../hooks/useWebSocket';
import { BarChart3, RefreshCw, Layers, CheckSquare, Wifi, WifiOff, Award } from 'lucide-react';

export const PreconteoView: React.FC = () => {
  const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:3001';
  const { boletin, isConnected, isConnecting } = useWebSocket(API_URL);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [isResetting, setIsResetting] = useState<boolean>(false);

  // Forzar simulación de boletín instantáneo vía HTTP POST
  const triggerSimulation = async () => {
    setIsSimulating(true);
    try {
      const res = await fetch(`${API_URL}/api/boletines/simular`, {
        method: 'POST',
      });
      if (!res.ok) throw new Error('Error al simular boletín');
    } catch (e) {
      console.error(e);
    } finally {
      setIsSimulating(false);
    }
  };

  // Reiniciar simulación de boletines a cero
  const resetSimulation = async () => {
    setIsResetting(true);
    try {
      const res = await fetch(`${API_URL}/api/boletines/reiniciar`, {
        method: 'POST',
      });
      if (res.ok) {
        // Recargar página para limpiar estado
        window.location.reload();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsResetting(false);
    }
  };

  // Asignar colores vibrantes personalizados según candidato para maximizar el Wow-factor visual
  const getCandidatoColor = (nombre: string): string => {
    if (nombre.includes('Gómez')) return 'from-blue-600 to-indigo-500 shadow-blue-500/20';
    if (nombre.includes('Restrepo')) return 'from-emerald-500 to-teal-400 shadow-emerald-500/20';
    if (nombre.includes('Henao')) return 'from-amber-500 to-yellow-400 shadow-amber-500/20';
    return 'from-gray-500 to-gray-400';
  };

  const getCandidatoTextBadge = (nombre: string): string => {
    if (nombre.includes('Gómez')) return 'text-blue-400 border-blue-500/20 bg-blue-500/10';
    if (nombre.includes('Restrepo')) return 'text-emerald-400 border-emerald-500/20 bg-emerald-500/10';
    if (nombre.includes('Henao')) return 'text-amber-400 border-amber-500/20 bg-amber-500/10';
    return 'text-gray-400 border-gray-500/20 bg-gray-500/10';
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header y Estatus de Conexión */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-sm font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Transmisión Oficial Activa
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-white via-gray-100 to-gray-400 bg-clip-text text-transparent font-sans">
            Preconteo en Tiempo Real
          </h1>
          <p className="text-gray-400">
            Seguimiento de boletines emitidos por la Registraduría Nacional de Colombia.
          </p>
        </div>

        {/* Estatus Badge */}
        <div className="flex items-center gap-3 bg-brand-card/60 border border-brand-border/60 py-2.5 px-4 rounded-2xl shadow-inner">
          {isConnecting ? (
            <>
              <RefreshCw className="w-4 h-4 text-amber-500 animate-spin" />
              <span className="text-xs font-semibold text-amber-500">Sincronizando...</span>
            </>
          ) : isConnected ? (
            <>
              <Wifi className="w-5 h-5 text-emerald-400 animate-pulse" />
              <span className="text-xs font-semibold text-emerald-400">Servidor Conectado</span>
            </>
          ) : (
            <>
              <WifiOff className="w-5 h-5 text-red-400" />
              <span className="text-xs font-semibold text-red-400">Servidor Desconectado</span>
            </>
          )}
        </div>
      </div>

      {!boletin ? (
        <div className="glass-panel rounded-3xl p-12 text-center space-y-6 max-w-2xl mx-auto border border-brand-border">
          <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto border border-blue-500/20 text-blue-400">
            <BarChart3 className="w-8 h-8 animate-pulse" />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-white">Esperando Boletín Inicial...</h3>
            <p className="text-gray-400 text-sm leading-relaxed max-w-md mx-auto">
              Aún no se ha inyectado información en el sistema. Puedes presionar el botón de simulación rápida en el panel inferior para iniciar el preconteo.
            </p>
          </div>
          <button
            onClick={triggerSimulation}
            disabled={isSimulating}
            className="py-3 px-6 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-all duration-200 shadow-lg shadow-blue-600/30 flex items-center gap-2 mx-auto disabled:opacity-50"
          >
            {isSimulating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <BarChart3 className="w-4 h-4" />}
            Forzar Boletín #1 Inicial
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Panel Lateral: Progreso del Escrutinio */}
          <div className="lg:col-span-1 space-y-6">
            <div className="glass-panel rounded-3xl p-6 space-y-6 border border-brand-border">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Layers className="w-5 h-5 text-amber-500" />
                  Escrutinio General
                </h3>
                <span className="text-xs font-bold text-amber-500 border border-amber-500/20 bg-amber-500/10 px-2.5 py-1 rounded-lg uppercase tracking-wide">
                  Boletín #{boletin.numero_boletin}
                </span>
              </div>

              <div className="border-t border-brand-border/40"></div>

              {/* Porcentaje Progreso Radial/Barra */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400 font-medium">Mesas Escrutadas</span>
                  <span className="text-white font-bold">{boletin.mesas_escrutadas.porcentaje}%</span>
                </div>
                <div className="w-full bg-brand-dark rounded-full h-3.5 border border-brand-border overflow-hidden p-0.5">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-indigo-500 h-2 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${boletin.mesas_escrutadas.porcentaje}%` }}
                  ></div>
                </div>
              </div>

              {/* Estadísticas de Mesas */}
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="bg-brand-dark/40 border border-brand-border/40 p-4 rounded-2xl">
                  <p className="text-xs text-gray-400 font-medium">Procesadas</p>
                  <p className="text-lg font-bold text-white mt-1">
                    {boletin.mesas_escrutadas.procesadas.toLocaleString()}
                  </p>
                </div>
                <div className="bg-brand-dark/40 border border-brand-border/40 p-4 rounded-2xl">
                  <p className="text-xs text-gray-400 font-medium">Totales</p>
                  <p className="text-lg font-bold text-gray-300 mt-1">
                    {boletin.mesas_escrutadas.total.toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="border-t border-brand-border/40"></div>

              {/* Votos Adicionales */}
              <div className="space-y-4">
                <h4 className="text-sm font-semibold text-gray-300">Otros Reportes</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-sm p-3 rounded-xl bg-brand-dark/20 border border-brand-border/30">
                    <span className="text-gray-400 font-medium">Votos en Blanco</span>
                    <span className="text-white font-bold">{boletin.votos_en_blanco.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm p-3 rounded-xl bg-brand-dark/20 border border-brand-border/30">
                    <span className="text-gray-400 font-medium">Votos Nulos</span>
                    <span className="text-white font-bold">{boletin.votos_nulos.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <p className="text-[10px] text-gray-500 italic">
                  Última actualización: {new Date(boletin.fecha_emision).toLocaleTimeString()}
                </p>
              </div>
            </div>
          </div>

          {/* Panel Principal: Gráficos de Barras de Candidatos */}
          <div className="lg:col-span-2 space-y-6">
            <div className="glass-panel rounded-3xl p-6 md:p-8 space-y-6 border border-brand-border">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Award className="w-5 h-5 text-blue-500" />
                Resultados Presidenciales Parciales
              </h3>

              <div className="space-y-6">
                {boletin.resultados_candidatos
                  .sort((a, b) => b.votos_totales - a.votos_totales)
                  .map((r, index) => {
                    return (
                      <div key={r.candidato_id} className="space-y-2 group">
                        {/* Datos del Candidato */}
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-3">
                            <span className="w-6 h-6 rounded-lg bg-brand-dark border border-brand-border flex items-center justify-center text-xs font-bold text-gray-400">
                              {index + 1}
                            </span>
                            <span className="font-extrabold text-white text-base md:text-lg">{r.nombre}</span>
                            <span className={`text-[10px] md:text-xs font-bold px-2 py-0.5 rounded-md border uppercase tracking-wider ${getCandidatoTextBadge(r.nombre)}`}>
                              {r.porcentaje}%
                            </span>
                          </div>
                          <span className="text-xs md:text-sm font-semibold text-gray-400">
                            {r.votos_totales.toLocaleString()} votos
                          </span>
                        </div>

                        {/* Barra Animada de Votos */}
                        <div className="w-full bg-brand-dark/50 rounded-2xl h-8 border border-brand-border/60 p-1 overflow-hidden relative">
                          <div
                            className={`bg-gradient-to-r ${getCandidatoColor(r.nombre)} h-full rounded-xl transition-all duration-1000 ease-out shadow-lg`}
                            style={{ width: `${r.porcentaje}%` }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Panel Auxiliar del Desarrollador (Simulador y Resets) */}
      <div className="bg-brand-card/40 border border-brand-border/60 rounded-3xl p-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="space-y-1 text-center md:text-left">
          <h4 className="text-sm font-bold text-amber-500 flex items-center justify-center md:justify-start gap-1">
            <CheckSquare className="w-4 h-4" />
            Panel de Simulación de la Registraduría (Evaluador)
          </h4>
          <p className="text-xs text-gray-400">
            Simula el ingreso en vivo de nuevos boletines oficiales de forma instantánea. Las barras de votación transicionarán fluidamente en respuesta a las emisiones de WebSocket del servidor.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            onClick={triggerSimulation}
            disabled={isSimulating}
            className="py-3 px-5 rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-400 hover:bg-blue-500 hover:text-white text-xs font-bold transition-all duration-200 flex items-center gap-2 disabled:opacity-50"
          >
            {isSimulating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <BarChart3 className="w-4 h-4" />}
            Emitir Siguiente Boletín
          </button>
          <button
            onClick={resetSimulation}
            disabled={isResetting}
            className="py-3 px-5 rounded-xl border border-red-500/20 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white text-xs font-bold transition-all duration-200 flex items-center gap-2 disabled:opacity-50"
          >
            {isResetting ? <RefreshCw className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
            Reiniciar Conteo
          </button>
        </div>
      </div>
    </div>
  );
};
