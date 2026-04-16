import React from 'react';
import { usePlayerStore } from '../store/gameStore';
import { SpecterClass } from '../lib/rpg';
import { Sparkles, Shield, Swords, BookOpen, FlaskConical, Coins } from 'lucide-react';
import { cn } from '../lib/utils';

export function Cosmos() {
  const { specterClass, setSpecterClass, potions, buyPotion, obolos } = usePlayerStore();

  const classes: { id: SpecterClass; name: string; desc: string; icon: React.ReactNode; color: string }[] = [
    { id: 'violence', name: 'Violencia', desc: '+20% Daño de Combate', icon: <Swords className="w-8 h-8" />, color: 'text-red-500' },
    { id: 'defense', name: 'Defensa', desc: '+20% Vida Máxima', icon: <Shield className="w-8 h-8" />, color: 'text-blue-500' },
    { id: 'wisdom', name: 'Sabiduría', desc: '+20% Ganancia de EXP', icon: <BookOpen className="w-8 h-8" />, color: 'text-hades-purple' },
  ];

  return (
    <div className="space-y-12">
      <section>
        <h2 className="font-display text-3xl uppercase tracking-widest neon-text-primary mb-2">Alineación Cósmica</h2>
        <p className="text-gray-400 mb-8">Elige tu camino. Tu alineación forja tu destino en el Inframundo.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {classes.map((c) => {
            const isActive = specterClass === c.id;
            return (
              <button
                key={c.id}
                onClick={() => setSpecterClass(c.id)}
                className={cn(
                  "glass-panel p-8 clip-diagonal text-left transition-all duration-300 relative overflow-hidden group",
                  isActive ? "border-hades-accent bg-hades-accent/10 shadow-[0_0_15px_rgba(0,240,255,0.2)]" : "hover:border-white/30"
                )}
              >
                {isActive && <div className="absolute inset-0 bg-gradient-to-br from-hades-accent/20 to-transparent pointer-events-none" />}
                <div className={cn("mb-4", c.color)}>{c.icon}</div>
                <h3 className="font-display text-2xl uppercase tracking-widest text-white mb-2">{c.name}</h3>
                <p className="text-gray-400 text-sm">{c.desc}</p>
                
                {isActive && (
                  <div className="absolute top-4 right-4 text-xs font-bold text-hades-accent uppercase tracking-widest">
                    Activo
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="font-display text-3xl uppercase tracking-widest neon-text-primary mb-2">Alquimista</h2>
        <p className="text-gray-400 mb-8">Compra consumibles para sobrevivir al Abismo.</p>
        
        <div className="glass-panel p-8 clip-diagonal flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-6">
            <div className="p-4 bg-green-900/30 border border-green-500/50 rounded-full text-green-400 shadow-[0_0_15px_rgba(34,197,94,0.3)]">
              <FlaskConical className="w-10 h-10" />
            </div>
            <div>
              <h3 className="font-display text-2xl uppercase tracking-widest text-white mb-1">Poción Estelar</h3>
              <p className="text-gray-400 text-sm mb-2">Restaura 50 PV instantáneamente durante el combate.</p>
              <p className="text-sm">Posees: <span className="text-white font-bold">{potions}</span></p>
            </div>
          </div>
          
          <button
            onClick={buyPotion}
            disabled={obolos < 50}
            className={cn(
              "flex items-center gap-2 px-8 py-4 uppercase tracking-widest text-sm font-bold transition-all clip-diagonal",
              obolos >= 50 
                ? "bg-hades-primary/20 text-white hover:bg-hades-primary/40 border border-hades-primary/50 shadow-[0_0_10px_rgba(255,0,60,0.3)]" 
                : "bg-gray-900 text-gray-600 border border-gray-800 cursor-not-allowed"
            )}
          >
            Comprar (50 <Coins className="w-4 h-4 inline" />)
          </button>
        </div>
      </section>
    </div>
  );
}
