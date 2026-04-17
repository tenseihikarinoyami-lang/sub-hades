import React from 'react';
import { usePlayerStore } from '../store/gameStore';
import { motion } from 'motion/react';
import { Target, CheckCircle2 } from 'lucide-react';

export function DailyQuests() {
  const { quests, completeQuest } = usePlayerStore();

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h2 className="text-4xl font-display uppercase tracking-widest text-yellow-500 mb-12 text-center drop-shadow-[0_0_10px_rgba(234,179,8,0.5)]">Contratos Diarios</h2>
      <div className="grid gap-6">
        {quests.length === 0 && <p className="text-gray-500 italic text-center">No hay nuevos contratos por hoy.</p>}
        {quests.map((quest, i) => (
          <div key={i} className="glass-panel p-6 flex justify-between items-center clip-diagonal border border-white/10 hover:border-yellow-600/50 transition-all">
            <div className="flex items-center gap-6">
              <Target className={quest.completed ? "text-green-500 w-8 h-8" : "text-yellow-500 w-8 h-8"} />
              <div>
                <h3 className="text-2xl font-bold font-display uppercase tracking-wider">{quest.title}</h3>
                <p className="text-sm text-gray-400 mt-1">{quest.desc}</p>
              </div>
            </div>
            {!quest.completed && (
                <button onClick={() => completeQuest(i)} className="px-8 py-3 bg-white/5 hover:bg-white/10 transition-all font-bold uppercase tracking-widest text-xs clip-diagonal border border-white/10">
                    Reclamar
                </button>
            )}
            {quest.completed && <CheckCircle2 className="text-green-500 w-8 h-8" />}
          </div>
        ))}
      </div>
    </div>
  );
}
