import React from 'react';
import { usePlayerStore } from '../store/gameStore';
import { motion } from 'motion/react';
import { Clock, CheckCircle } from 'lucide-react';

export function Expeditions() {
  const { expeditions, startExpedition } = usePlayerStore();

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h2 className="text-4xl font-display uppercase tracking-widest text-hades-accent mb-12 text-center drop-shadow-[0_0_10px_rgba(255,0,60,0.5)]">Expediciones Automáticas</h2>
      <div className="grid gap-6">
        {['Bosque Sombrío', 'Ruinas del Tártaro', 'Abismo de Hielo'].map((loc) => (
          <div key={loc} className="glass-panel p-6 flex justify-between items-center clip-diagonal border border-white/10 hover:border-hades-primary/50 transition-all">
            <div>
              <h3 className="text-2xl font-bold font-display uppercase tracking-wider">{loc}</h3>
              <p className="text-sm text-gray-400 mt-1">Duración: 2 horas • Riesgo: Medio</p>
            </div>
            <button onClick={() => startExpedition(loc)} className="px-8 py-3 bg-hades-primary hover:bg-hades-accent transition-all font-bold uppercase tracking-widest clip-diagonal shadow-[0_0_15px_rgba(255,0,60,0.4)]">
              Iniciar
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
