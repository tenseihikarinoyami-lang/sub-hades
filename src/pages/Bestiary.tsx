import React from 'react';
import { usePlayerStore } from '../store/gameStore';
import { motion } from 'motion/react';
import { BookOpen, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PRIMORDIALS } from '../lib/primordials';
import { SPECTERS } from '../lib/specters';

import React, { useState } from 'react';
import { usePlayerStore } from '../store/gameStore';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, X, Sparkles, Skull, Crown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PRIMORDIALS } from '../lib/primordials';
import { SPECTERS } from '../lib/specters';
import { cn } from '../lib/utils';

export function Bestiary() {
  const { bestiary } = usePlayerStore();
  const navigate = useNavigate();
  const [selected, setSelected] = useState<any>(null);

  return (
    <div className="fixed inset-0 z-50 bg-black p-8 overflow-y-auto font-sans">
      {/* Texture Background */}
      <div className="absolute inset-0 z-0 opacity-30 bg-[url('https://www.transparenttextures.com/patterns/black-scales.png')]" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <header className="flex justify-between items-center mb-12 border-b border-yellow-600/30 pb-6">
          <h2 className="font-display text-5xl uppercase tracking-widest text-yellow-500 drop-shadow-[0_0_10px_rgba(234,179,8,0.5)] flex items-center gap-4">
            <BookOpen className="w-10 h-10" /> Bestiario
          </h2>
          <button onClick={() => navigate('/')} className="p-3 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 transition-colors">
            <X className="w-6 h-6 text-white" />
          </button>
        </header>

        <section className="mb-16">
            <h3 className="text-2xl font-display uppercase tracking-widest text-red-500 mb-8 flex items-center gap-3">
                <Crown className="w-8 h-8" /> Primordiales
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRIMORDIALS.map(boss => {
                const isDefeated = bestiary.includes(boss.id);
                return (
                    <motion.button
                        key={boss.id}
                        whileHover={{ scale: 1.02 }}
                        onClick={() => isDefeated && setSelected(boss)}
                        className={cn(
                            "glass-panel p-6 clip-diagonal border transition-all text-left group",
                            isDefeated ? "border-white/20 hover:border-yellow-500/50" : "border-white/5 opacity-50 cursor-default"
                        )}
                    >
                        <div className="w-full h-32 mb-4 bg-black/50 border border-white/10 flex items-center justify-center overflow-hidden relative">
                            {isDefeated ? (
                                <img src={`https://picsum.photos/seed/${boss.id}/400/200`} alt={boss.name} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" referrerPolicy="no-referrer" />
                            ) : (
                                <Skull className="w-12 h-12 text-gray-800" />
                            )}
                        </div>
                        <h4 className={cn("text-xl font-bold font-display uppercase", isDefeated ? "text-yellow-400" : "text-gray-600")}>
                            {isDefeated ? boss.name : "???"}
                        </h4>
                        <p className="text-xs text-gray-500 mt-1">{isDefeated ? boss.title : "Desconocido"}</p>
                    </motion.button>
                );
            })}
            </div>
        </section>

        <section>
            <h3 className="text-2xl font-display uppercase tracking-widest text-blue-500 mb-8 flex items-center gap-3">
                <Sparkles className="w-8 h-8" /> Espectros
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {SPECTERS.slice(0, 18).map(spec => (
                    <div key={spec.id} className="glass-panel p-4 clip-diagonal border border-white/5 flex flex-col items-center text-center">
                        <div className="w-16 h-16 bg-black/50 rounded-full mb-2 border border-white/10 flex items-center justify-center">
                            <Skull className="w-6 h-6 text-gray-600" />
                        </div>
                        <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">{spec.surplice}</p>
                    </div>
                ))}
            </div>
        </section>
      </div>
      
      <AnimatePresence>
        {selected && (
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/90 z-[60] flex items-center justify-center p-8"
                onClick={() => setSelected(null)}
            >
                <div className="glass-panel p-12 clip-diagonal max-w-2xl w-full border border-yellow-600/50" onClick={e => e.stopPropagation()}>
                    <h2 className="text-4xl font-display text-yellow-400 mb-4 uppercase tracking-widest">{selected.name}</h2>
                    <p className="text-xl text-yellow-600 mb-6 font-serif italic">"{selected.title}"</p>
                    <p className="text-gray-300 text-lg leading-relaxed mb-8">{selected.desc}</p>
                    <div className="p-4 bg-black/50 border border-white/10 mb-8">
                        <p className="text-sm text-gray-400 font-bold mb-2">EFECTO GLOBAL:</p>
                        <p className="text-yellow-200">{selected.globalEffect.description}</p>
                    </div>
                    <button onClick={() => setSelected(null)} className="w-full py-4 bg-yellow-600/20 border border-yellow-600 hover:bg-yellow-600/40 transition-colors uppercase tracking-widest font-bold">
                        Cerrar
                    </button>
                </div>
            </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

