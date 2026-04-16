import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePlayerStore } from '../store/gameStore';
import { Map, Swords, Lock, Trophy } from 'lucide-react';
import { cn } from '../lib/utils';

export function Campaign() {
  const { campaignProgress } = usePlayerStore();
  const navigate = useNavigate();

  const SAGAS = [
    { id: 1, name: "El Descenso", desc: "Las almas recién llegadas luchan en el purgatorio.", reqLevel: 1 },
    { id: 2, name: "El Despertar", desc: "Los espectros comienzan a organizarse en ejércitos.", reqLevel: 5 },
    { id: 3, name: "Ira de los Titanes", desc: "Las antiguas deidades menores escapan de sus prisiones.", reqLevel: 10 },
    { id: 4, name: "El Juicio Final", desc: "Las puertas del palacio de Hades.", reqLevel: 20 },
  ];

  const startChapter = (id: number) => {
    // Para simplificar esta demo, usar la arena normal pero lo marcamos conceptualmente
    // En el futuro, la campaña podría empujar al jugador a la arena con una lista específica de IDs de enemigos o dificultad fija.
    // Navegaremos a la arena normal como representación de que "comenzó" ese nivel.
    alert(`Iniciando Saga: ${SAGAS.find(s=>s.id === id)?.name}\nModo Descendente de Campaña en Desarrollo. Se te redireccionará a la Arena de Almas en la dificultad correspondiente.`);
    navigate('/arena');
  };

  return (
    <div className="space-y-12 max-w-5xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="font-display text-4xl md:text-6xl uppercase tracking-widest neon-text-accent mb-4">Campeones Caídos</h2>
        <p className="text-gray-400 font-bold tracking-widest uppercase">Revive la senda sangrienta del abismo. Progresión de Historia.</p>
      </div>

      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-white/10 -translate-x-1/2" />
        
        <div className="space-y-12">
          {SAGAS.map((saga, index) => {
            const isUnlocked = campaignProgress >= saga.id;
            const isComplete = campaignProgress > saga.id;
            const isLeft = index % 2 === 0;
            
            return (
              <div key={saga.id} className={cn("relative flex items-center md:justify-between w-full flex-col md:flex-row", isLeft ? "md:flex-row-reverse" : "")}>
                
                {/* Center Node */}
                <div className="absolute left-8 md:left-1/2 w-8 h-8 rounded-full -translate-x-1/2 flex items-center justify-center z-10 bg-hades-bg border-4 border-hades-bg">
                   {isComplete ? (
                     <div className="w-full h-full bg-hades-accent rounded-full shadow-[0_0_10px_rgba(0,240,255,0.8)]" />
                   ) : isUnlocked ? (
                     <div className="w-full h-full bg-hades-primary rounded-full shadow-[0_0_10px_rgba(255,0,60,0.8)] animate-pulse" />
                   ) : (
                     <div className="w-full h-full bg-gray-600 rounded-full" />
                   )}
                </div>

                {/* Content Panel */}
                <div className="w-full md:w-[45%] pl-20 md:pl-0">
                  <div className={cn(
                    "glass-panel p-6 md:p-8 clip-diagonal transition-all duration-300",
                    isUnlocked ? "border-hades-primary/40 hover:border-hades-primary hover:bg-white/5" : "opacity-50 border-white/5 grayscale"
                  )}>
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <span className="text-xs uppercase font-bold tracking-widest text-gray-500 mb-1 block">Capítulo {saga.id}</span>
                        <h3 className={cn("font-display text-2xl uppercase tracking-wider", isUnlocked ? "text-white" : "text-gray-500")}>
                          {saga.name}
                        </h3>
                      </div>
                      {!isUnlocked ? (
                        <Lock className="w-6 h-6 text-gray-600" />
                      ) : isComplete ? (
                         <Trophy className="w-6 h-6 text-hades-accent" />
                      ) : (
                         <Map className="w-6 h-6 text-hades-primary" />
                      )}
                    </div>
                    
                    <p className="text-gray-400 text-sm mb-6 font-bold tracking-wide">{saga.desc}</p>
                    
                    <div className="flex justify-between items-center mt-6 pt-6 border-t border-white/10">
                      <span className="text-xs uppercase tracking-widest text-gray-500">
                        Nivel Req: {saga.reqLevel}
                      </span>
                      
                      <button
                        onClick={() => startChapter(saga.id)}
                        disabled={!isUnlocked}
                        className={cn(
                          "px-6 py-2 text-xs font-bold uppercase tracking-widest transition-colors flex items-center gap-2",
                          isUnlocked 
                            ? "bg-hades-primary/20 text-hades-primary border border-hades-primary/50 hover:bg-hades-primary hover:text-white" 
                            : "bg-gray-900 text-gray-600 cursor-not-allowed"
                        )}
                      >
                         <Swords className="w-4 h-4" /> Entrar
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
