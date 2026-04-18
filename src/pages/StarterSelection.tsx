import React, { useState } from 'react';
import { usePlayerStore } from '../store/gameStore';
import { SPECTERS } from '../lib/specters';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';
import { useNavigate } from 'react-router-dom';

export function StarterSelection() {
  const { setHasStarted, setSpecter, unlockSpecter } = usePlayerStore();
  const [selected, setSelected] = useState<number | null>(null);
  const navigate = useNavigate();

  const starterIds = [1, 2, 3];
  const starters = SPECTERS.filter(s => starterIds.includes(s.id));

  const handleStart = () => {
    if (selected) {
      unlockSpecter(selected);
      setSpecter(selected);
      setHasStarted();
      setTimeout(() => {
        navigate('/');
      }, 100);
    }
  };

  return (
    <div className="fixed inset-0 bg-black z-[100] overflow-y-auto custom-scrollbar">
      <div className="min-h-full flex flex-col items-center justify-center p-4 md:p-8 py-12 relative">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/hades/1920/1080?blur=4')] opacity-20 bg-cover bg-center fixed" />
        
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 text-center mb-8 md:mb-12 mt-8 md:mt-0">
          <h1 className="font-display text-4xl md:text-7xl uppercase neon-text-primary tracking-[0.2em] mb-4">El Origen</h1>
          <p className="text-gray-400 font-bold tracking-widest text-xs md:text-sm max-w-xl mx-auto uppercase px-4">
            Tu alma ha despertado en el vacío. Para comenzar tu descenso, adquiere el recipiente de una estrella del inframundo.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 relative z-10 w-full max-w-6xl px-4">
          {starters.map((s, i) => (
            <motion.div 
              key={s.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              onClick={() => setSelected(s.id)}
              className={cn(
                "glass-panel cursor-pointer clip-diagonal relative group transition-all duration-300 flex flex-col",
                selected === s.id ? "border-hades-primary bg-hades-primary/10 scale-100 sm:scale-105" : "border-white/10 hover:border-white/30 bg-black/60 hover:bg-black/80"
              )}
            >
              {selected === s.id && (
                <div className="absolute top-4 right-4 text-hades-accent animate-pulse z-20">
                  <Sparkles className="w-6 h-6" />
                </div>
              )}
              
              <div className="p-6 md:p-8 flex-1 flex flex-col">
                <h3 className="text-xl md:text-3xl font-display uppercase drop-shadow-[0_0_10px_rgba(255,0,60,0.8)] mb-2 mt-2 text-white">
                  {s.name}
                </h3>
                <p className="text-[10px] md:text-xs uppercase tracking-widest text-hades-primary mb-4 md:mb-6">{s.star}</p>
                
                <div className="bg-black/50 p-4 border border-white/5 mt-auto text-xs md:text-sm">
                  <p className="text-gray-300 mb-2 font-bold tracking-widest uppercase">Pasiva: {s.passiveType}</p>
                  <p className="text-gray-400 leading-relaxed uppercase">{s.passiveDesc}</p>
                </div>
              </div>
              {/* Visual Flair */}
              <div className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-hades-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>

        <motion.button 
          initial={{ opacity: 0 }} animate={{ opacity: selected ? 1 : 0 }}
          onClick={handleStart}
          disabled={!selected}
          className="mt-8 md:mt-12 relative z-10 px-8 md:px-12 py-4 text-sm md:text-base uppercase tracking-[0.3em] font-bold text-white glass-panel clip-diagonal border-hades-primary bg-hades-primary/20 hover:bg-hades-primary/40 transition-colors flex items-center gap-3"
        >
          Iniciar Descenso <ArrowRight className="w-5 h-5" />
        </motion.button>
      </div>
    </div>
  );
}
