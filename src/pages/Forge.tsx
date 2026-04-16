import React from 'react';
import { usePlayerStore } from '../store/gameStore';
import { getRarityColor, getUpgradeCost } from '../lib/rpg';
import { Anvil, Coins, ArrowUpCircle } from 'lucide-react';
import { cn } from '../lib/utils';

export function Forge() {
  const { inventory, obolos, upgradeItem } = usePlayerStore();

  const typeLabels = { weapon: 'Arma', armor: 'Armadura', artifact: 'Artefacto' };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="font-display text-3xl uppercase tracking-widest neon-text-primary mb-2">La Fragua</h2>
          <p className="text-gray-400">Mejora tu equipamiento usando Óbolos.</p>
        </div>
        <div className="glass-panel px-6 py-3 clip-diagonal flex items-center gap-2 text-yellow-500">
          <Coins className="w-5 h-5" />
          <span className="font-bold text-xl">{obolos}</span>
        </div>
      </div>

      {inventory.length === 0 ? (
        <div className="glass-panel p-12 text-center text-gray-500 clip-diagonal">
          No tienes objetos para forjar.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {inventory.map((item) => {
            const cost = getUpgradeCost(item);
            const canAfford = obolos >= cost;
            const nextStat = Math.floor(item.statBonus * 1.15);
            
            return (
              <div key={item.id} className="glass-panel p-6 clip-diagonal relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-hades-primary/5 pointer-events-none" />
                
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className={cn("font-bold text-lg", getRarityColor(item.rarity))}>{item.name}</h4>
                      <span className="text-xs text-gray-500 uppercase">{typeLabels[item.type]} • NIVEL {item.level}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between mb-6 p-3 bg-black/40 border border-white/5">
                    <div className="text-center">
                      <p className="text-xs text-gray-500 uppercase">Actual</p>
                      <p className="text-white font-bold">+{item.statBonus}</p>
                    </div>
                    <ArrowUpCircle className="w-5 h-5 text-hades-accent" />
                    <div className="text-center">
                      <p className="text-xs text-gray-500 uppercase">Siguiente</p>
                      <p className="text-hades-accent font-bold">+{nextStat}</p>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => upgradeItem(item.id)}
                    disabled={!canAfford}
                    className={cn(
                      "w-full flex items-center justify-center gap-2 py-3 uppercase tracking-widest text-sm font-bold transition-all",
                      canAfford 
                        ? "bg-hades-primary/20 text-white hover:bg-hades-primary/40 border border-hades-primary/50" 
                        : "bg-gray-900 text-gray-600 border border-gray-800 cursor-not-allowed"
                    )}
                  >
                    <Anvil className="w-4 h-4" />
                    Forjar ({cost} <Coins className="w-3 h-3 inline" />)
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
