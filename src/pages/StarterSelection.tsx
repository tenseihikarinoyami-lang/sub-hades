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
      navigate('/');
    }
  };

  return (
    <div className="fixed inset-0 bg-black z-[100] flex flex-col items-center justify-center p-6 overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/hades/1920/1080?blur=4')] opacity-20" />
       
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 text-center mb-12">
        <h1 className="font-display text-5xl md:text-7xl uppercase neon-text-primary tracking-[0.2em] mb-4">El Origen</h1>
        <p className="text-gray-400 font-bold tracking-widest max-w-xl mx-auto uppercase">
          Tu alma ha despertado en el vacío. Para comenzar tu descenso, adquiere el recipiente de una estrella del inframundo.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10 w-full max-w-6xl">
        {starters.map((s, i) => (
          <motion.div 
            key={s.id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            onClick={() => setSelected(s.id)}
            className={cn(
              "glass-panel cursor-pointer clip-diagonal relative group transition-all duration-300",
              selected === s.id ? "border-hades-primary bg-hades-primary/10 scale-105" : "border-white/10 hover:border-white/30 bg-black/60 hover:bg-black/80"
            )}
          >
            {selected === s.id && (
              <div className="absolute top-4 right-4 text-hades-accent animate-pulse">
                <Sparkles className="w-6 h-6" />
              </div>
            )}
            
            <div className="p-8">
              <h3 className="text-xl md:text-3xl font-display uppercase drop-shadow-[0_0_10px_rgba(255,0,60,0.8)] mb-2 mt-4 text-white">
                {s.name}
              </h3>
              <p className="text-xs uppercase tracking-widest text-hades-primary mb-6">{s.star}</p>
              
              <div className="bg-black/50 p-4 border border-white/5 mb-6 text-sm">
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
        className="mt-12 relative z-10 px-12 py-4 uppercase tracking-[0.3em] font-bold text-white glass-panel clip-diagonal border-hades-primary bg-hades-primary/20 hover:bg-hades-primary/40 transition-colors flex items-center gap-3"
      >
        Iniciar Descenso <ArrowRight className="w-5 h-5" />
      </motion.button>
    </div>
  );
}
