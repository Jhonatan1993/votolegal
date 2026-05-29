import React, { useState } from 'react';
import { ComparadorView } from './views/ComparadorView';
import { MatrizView } from './views/MatrizView';
import { Sparkles, Vote, Target, Linkedin } from 'lucide-react';

export const App: React.FC = () => {
  const [seccionActiva, setSeccionActiva] = useState<'comparador' | 'matriz'>('comparador');
  const [candidatoFocoId, setCandidatoFocoId] = useState<string | null>(null);

  return (
    <div className="min-h-screen flex flex-col justify-between">
      {/* Barra de Navegación Premium */}
      <header className="sticky top-0 z-50 bg-[#0B0F19]/80 backdrop-blur-md border-b border-brand-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
              <Vote className="w-5.5 h-5.5" />
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Voto<span className="text-blue-500 font-black">Legal</span>
              </span>
              <p className="text-[9px] font-bold text-amber-500 uppercase tracking-widest leading-none">Colombia 2026</p>
            </div>
          </div>

          {/* Menú de Secciones Píldoras */}
          <nav className="flex gap-2 bg-brand-dark/80 border border-brand-border/40 p-1.5 rounded-2xl">
            <button
              onClick={() => setSeccionActiva('comparador')}
              className={`flex items-center gap-2 px-3 sm:px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                seccionActiva === 'comparador'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                  : 'text-gray-400 hover:text-gray-200 hover:bg-brand-card/40'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>propuestas de gobierno</span>
            </button>
            
            <button
              onClick={() => setSeccionActiva('matriz')}
              className={`flex items-center gap-2 px-3 sm:px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                seccionActiva === 'matriz'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                  : 'text-gray-400 hover:text-gray-200 hover:bg-brand-card/40'
              }`}
            >
              <Target className="w-4 h-4" />
              Elegir propuestas
            </button>
          </nav>
        </div>
      </header>
 
      {/* Contenedor de Vista Activa */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-grow w-full">
        {seccionActiva === 'comparador' ? (
          <ComparadorView candidatoFocoId={candidatoFocoId} setCandidatoFocoId={setCandidatoFocoId} />
        ) : (
          <MatrizView alFinalizarTest={(candidatoId) => {
            setCandidatoFocoId(candidatoId);
            setSeccionActiva('comparador');
          }} />
        )}
      </main>

      {/* Footer Institucional */}
      <footer className="bg-brand-card/25 border-t border-brand-border/40 py-8 mt-12 text-center text-xs text-gray-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          {/* Créditos de Autoría y LinkedIn */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-3 text-sm text-gray-400 font-medium">
            <span>© 2026 VotoLegal</span>
            <span className="hidden sm:inline text-gray-600">|</span>
            <span className="flex items-center gap-1.5">
              Diseñado y Desarrollado por el <strong>Ing. Jhonatan Paternina</strong>
            </span>
            <span className="hidden sm:inline text-gray-600">|</span>
            <a
              href="https://www.linkedin.com/in/jhonatanpater/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300 font-semibold transition-colors duration-200"
            >
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
          </div>
          
          {/* Nota Legal y Fines Pedagógicos */}
          <div className="text-[10px] text-gray-500 max-w-2xl mx-auto leading-relaxed border-t border-brand-border/20 pt-3">
            Todos los derechos de autor reservados. 
            <br />
            Información provista con fines pedagógicos y simulaciones oficiales.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
