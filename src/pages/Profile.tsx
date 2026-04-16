import { useState } from 'react';
import { usePlayerStore } from '../store/gameStore';
import { SPECTERS } from '../lib/specters';
import { User, Sparkles, Star, ChevronDown, Edit3 } from 'lucide-react';
import { cn } from '../lib/utils';

export function Profile() {
  const { 
    playerName, setPlayerName, currentSpecterId, setSpecter, 
    specterLevel, stellarDust, upgradeSpecter 
  } = usePlayerStore();
  
  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState(playerName);
  const [showSpecterList, setShowSpecterList] = useState(false);

  const currentSpecter = SPECTERS.find(s => s.id === currentSpecterId)!;
  const upgradeCost = 10 * specterLevel;
  const canUpgrade = stellarDust >= upgradeCost;

  const handleSaveName = () => {
    if (tempName.trim()) setPlayerName(tempName.trim());
    setIsEditingName(false);
  };

  return (
    <div className="space-y-12 max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="font-display text-4xl md:text-6xl uppercase tracking-widest neon-text-primary mb-4">Registro De Almas</h2>
        <p className="text-gray-400 font-bold tracking-widest uppercase">Asume tu identidad espectral. Despierta tu pasiva.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Profile Card */}
        <div className="glass-panel p-8 clip-hex relative overflow-hidden flex flex-col items-center text-center">
          <div className="absolute inset-0 bg-gradient-to-t from-hades-primary/20 to-transparent pointer-events-none" />
          
          <User className="w-24 h-24 text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.8)] mb-6 relative z-10" />
          
          {isEditingName ? (
            <div className="flex flex-col items-center gap-2 w-full max-w-xs relative z-10 mb-2">
              <input 
                type="text" 
                value={tempName}
                onChange={(e) => setTempName(e.target.value)}
                maxLength={20}
                className="w-full bg-black/50 border border-hades-primary/50 text-white px-4 py-2 text-center font-display uppercase tracking-widest outline-none focus:border-hades-primary"
                onKeyDown={(e) => e.key === 'Enter' && handleSaveName()}
              />
              <button 
                onClick={handleSaveName}
                className="text-xs uppercase font-bold tracking-widest text-hades-primary hover:text-white"
              >
                Guardar
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3 relative z-10 mb-2 group">
              <h3 className="font-display text-4xl text-white uppercase tracking-wider">{playerName}</h3>
              <button onClick={() => setIsEditingName(true)} className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-400 hover:text-white">
                <Edit3 className="w-5 h-5" />
              </button>
            </div>
          )}
          
          <p className="text-hades-primary font-bold tracking-widest uppercase text-sm mb-6 relative z-10">
            {currentSpecter.star}
          </p>

          <div className="w-full border-t border-white/10 pt-6 mt-auto relative z-10">
            <h4 className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">Polvo Estelar Obtenido</h4>
            <div className="flex items-center justify-center gap-2 text-2xl font-bold text-yellow-200 glow-yellow">
              <Sparkles className="w-6 h-6 text-yellow-200" />
              {stellarDust}
            </div>
          </div>
        </div>

        {/* Specter Passive & Awakening */}
        <div className="glass-panel p-8 clip-diagonal border-hades-accent/30 flex flex-col">
          <div className="flex justify-between items-start mb-6">
            <div>
               <span className="text-xs font-bold tracking-widest uppercase text-hades-accent mb-1 block">Espectro Asignado</span>
               <h3 className="font-display text-3xl uppercase text-white">{currentSpecter.name}</h3>
            </div>
            <div className="text-center">
               <span className="text-xs font-bold tracking-widest uppercase text-gray-500 mb-1 block">Nivel de Despertar</span>
               <div className="text-3xl font-display text-hades-accent">Lv.{specterLevel}</div>
            </div>
          </div>

          <div className="bg-black/50 border border-hades-accent/20 p-4 mb-8">
             <h4 className="flex items-center gap-2 text-sm font-bold tracking-widest uppercase text-white mb-2">
               <Star className="w-4 h-4 text-hades-accent" /> Habilidad Pasiva Única
             </h4>
             <p className="text-gray-300">
               {currentSpecter.passiveDesc} <span className="text-hades-accent font-bold text-lg">+{((currentSpecter.passiveBaseValue + ((specterLevel - 1) * 0.01)) * 100).toFixed(0)}%</span>
             </p>
          </div>

          <div className="mt-auto">
             <button
               onClick={upgradeSpecter}
               disabled={!canUpgrade}
               className={cn(
                 "w-full flex items-center justify-center gap-2 py-4 uppercase tracking-widest text-sm font-bold transition-all clip-diagonal border",
                 canUpgrade 
                  ? "bg-hades-accent/20 border-hades-accent text-hades-accent hover:bg-hades-accent hover:text-black" 
                  : "bg-gray-900 border-gray-800 text-gray-600 cursor-not-allowed"
               )}
             >
               Despertar Cosmos ({upgradeCost} <Sparkles className="w-4 h-4 inline" />)
             </button>
             <p className="text-center mt-3 text-xs text-gray-500 uppercase tracking-widest font-bold">Cada nivel aumenta la pasiva +1%.</p>
          </div>
        </div>
      </div>

      {/* Select Specter Drawer */}
      <div className="glass-panel border-white/10 p-6 object-cover">
        <button 
          onClick={() => setShowSpecterList(!showSpecterList)}
          className="w-full flex items-center justify-between uppercase tracking-widest font-bold text-white hover:text-hades-primary transition-colors"
        >
          <span>Seleccionar de la lista de los 108 Espectros</span>
          <ChevronDown className={cn("w-5 h-5 transition-transform", showSpecterList && "rotate-180")} />
        </button>
        
        {showSpecterList && (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
            {SPECTERS.map(s => {
              const isSelected = s.id === currentSpecterId;
              return (
                <button
                  key={s.id}
                  onClick={() => setSpecter(s.id)}
                  className={cn(
                    "p-3 text-left border text-xs uppercase font-bold tracking-wide transition-colors flex flex-col gap-1",
                    isSelected 
                      ? "bg-hades-primary/20 border-hades-primary text-white scale-105 shadow-[0_0_10px_rgba(255,0,60,0.5)] z-10 relative" 
                      : "bg-black/50 border-white/5 text-gray-400 hover:border-white/20 hover:text-gray-200"
                  )}
                >
                  <span className="text-white">{s.name}</span>
                  <span className={cn("text-[10px]", isSelected ? "text-hades-primary" : "text-gray-600")}>{s.star}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
