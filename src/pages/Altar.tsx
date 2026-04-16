import React, { useState } from 'react';
import { usePlayerStore } from '../store/gameStore';
import { SPECTERS, SpecterDef } from '../lib/specters';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Hexagon, Skull } from 'lucide-react';
import { cn } from '../lib/utils';
import { useNavigate } from 'react-router-dom';

export function Altar() {
  const { memoryFragments, unlockedSpecters, unlockSpecter } = usePlayerStore();
  const [pulling, setPulling] = useState(false);
  const [result, setResult] = useState<SpecterDef | null>(null);

  const PULL_COST = 5;

  const handlePull = () => {
    if (memoryFragments < PULL_COST || pulling) return;
    
    usePlayerStore.getState().addMemoryFragments(-PULL_COST);
    setPulling(true);
    setResult(null);

    // Filter specters we don't have
    const available = SPECTERS.filter(s => !unlockedSpecters.includes(s.id));
    
    setTimeout(() => {
      if (available.length === 0) {
        // If all unlocked, just give dust or something, or handle it
        alert("Ya posees a todos los Espectros del Inframundo.");
        setPulling(false);
        return;
      }
      
      const newSpecter = available[Math.floor(Math.random() * available.length)];
      unlockSpecter(newSpecter.id);
      setResult(newSpecter);
      setPulling(false);
    }, 3000); // 3 seconds of meteor animation
  };

  return (
    <div className="max-w-5xl mx-auto flex flex-col items-center justify-center min-h-[80vh] relative">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {pulling && (
           <motion.div 
             initial={{ top: '-10%', left: '80%', opacity: 1, scale: 0.5 }}
             animate={{ top: '60%', left: '40%', opacity: 0, scale: 3 }}
             transition={{ duration: 1.5, ease: 'easeIn' }}
             className="absolute w-4 h-32 bg-gradient-to-b from-white via-blue-400 to-transparent blur-[2px] rotate-45 transform origin-top"
           />
        )}
        {pulling && (
           <motion.div 
             initial={{ top: '-20%', left: '30%', opacity: 1, scale: 0.5 }}
             animate={{ top: '50%', left: '50%', opacity: 0, scale: 5 }}
             transition={{ duration: 1.2, ease: 'easeIn', delay: 0.8 }}
             className="absolute w-6 h-40 bg-gradient-to-b from-yellow-300 via-orange-500 to-transparent blur-[4px] -rotate-12 transform origin-top"
           />
        )}
      </div>

      {!result && (
        <div className="glass-panel p-12 text-center max-w-lg relative z-10 clip-diagonal border-hades-purple/30">
          <Hexagon className="w-20 h-20 mx-auto text-hades-purple mb-6 animate-[spin_10s_linear_infinite] drop-shadow-[0_0_15px_rgba(168,85,247,0.8)]" />
          <h2 className="font-display text-4xl uppercase tracking-widest neon-text-primary mb-4">El Altar Oscuro</h2>
          <p className="text-gray-400 mb-8 leading-relaxed font-bold">
            Ofrenda tus Fragmentos de Memoria para convocar a los Espectros latentes en las constelaciones.
          </p>
          
          <button
            onClick={handlePull}
            disabled={memoryFragments < PULL_COST || pulling}
            className="group relative px-8 py-4 bg-hades-purple/20 hover:bg-hades-purple/40 border border-hades-purple text-white transition-all w-full uppercase tracking-widest font-bold disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {pulling ? (
              <span className="animate-pulse">Sintonizando el Cosmos...</span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                Convocar (5 <Sparkles className="w-4 h-4 text-hades-purple" />)
              </span>
            )}
            <div className="absolute inset-0 border border-white/0 group-hover:border-white/20 transition-all scale-105" />
          </button>
          
          <p className="text-sm mt-4 text-gray-500">
            Fragmentos disponibles: <span className="text-hades-purple font-bold">{memoryFragments}</span>
          </p>
        </div>
      )}

      <AnimatePresence>
        {result && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="glass-panel p-8 md:p-12 text-center max-w-2xl relative z-20 border-hades-accent/50 shadow-[0_0_50px_rgba(0,240,255,0.2)] bg-black/80"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-hades-accent/20 blur-[50px] rounded-full pointer-events-none" />
            
            <p className="text-hades-accent uppercase tracking-[0.4em] font-bold text-xs md:text-sm mb-4">Nuevo Espectro Despertado</p>
            <h3 className="text-4xl md:text-6xl font-display uppercase tracking-wider text-white mb-2 drop-shadow-[0_0_10px_white]">
              {result.name}
            </h3>
            <p className="text-sm text-gray-400 tracking-widest uppercase mb-8 glow-accent">
              {result.star}
            </p>

            <div className="bg-black/50 p-6 border border-white/10 mb-8 flex flex-col items-center">
               <Skull className="w-10 h-10 text-gray-500 mb-4" />
               <p className="text-hades-primary uppercase tracking-widest text-xs font-bold mb-2">Bendición Pasiva</p>
               <p className="text-lg text-white font-serif italic text-center max-w-md">"{result.passiveDesc}"</p>
            </div>

            <button 
              onClick={() => setResult(null)}
              className="px-8 py-3 bg-white/5 hover:bg-white/10 border border-white/20 text-white uppercase tracking-widest text-sm transition-colors"
            >
              Aceptar
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
