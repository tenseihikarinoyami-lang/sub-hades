import React from 'react';
import { usePlayerStore } from '../store/gameStore';
import { Settings, RefreshCw, Sparkles, Sword, Coins, ShieldCheck, Skull } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function SettingsProfile() {
  const { prestigeLevel, prestige, level } = usePlayerStore();
  const navigate = useNavigate();

  const handlePrestige = () => {
    if (level < 50) return;
    if (confirm("¿Estás seguro de reencarnar? Perderás todo tu nivel e inventario actual, pero ganarás mejoras pasivas permanentes y aumentarás tu Nivel de Prestigio.")) {
      prestige();
      navigate('/');
    }
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="flex items-center gap-4 border-b border-hades-primary/30 pb-4">
        <h2 className="font-display text-3xl uppercase tracking-widest neon-text-primary flex items-center gap-2">
           <Settings className="w-8 h-8" /> Configuración Cósmica
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Reencarnacion */}
        <div className="glass-panel p-8 clip-diagonal border-purple-500/30 bg-purple-900/10">
          <div className="flex items-center gap-4 mb-6">
            <RefreshCw className="w-8 h-8 text-purple-400" />
            <div>
              <h3 className="font-display text-2xl text-purple-400 uppercase tracking-widest">Reencarnación Abismal</h3>
              <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">Nivel de Prestigio Actual: {prestigeLevel}</p>
            </div>
          </div>
          <p className="text-sm text-gray-300 mb-6 leading-relaxed font-bold tracking-wide">
            Abandona tu cuerpo actual para renacer. Requiere Nivel 50+. Perderás nivel e inventario, pero ganarás <span className="text-emerald-400">+5% Vida Base</span> y <span className="text-yellow-400">+5% Probabilidad de Loot</span> permanentemente por nivel de prestigio.
          </p>
          <button 
            disabled={level < 50}
            onClick={handlePrestige}
            className="w-full py-4 uppercase tracking-[0.2em] font-bold border border-purple-500 text-purple-400 hover:bg-purple-500/20 disabled:opacity-30 disabled:hover:bg-transparent transition-all"
          >
            {level < 50 ? `Requiere Nivel 50 (Actual: ${level})` : 'Iniciar Reencarnación'}
          </button>
        </div>

        {/* Placeholder for future settings */}
        <div className="glass-panel p-8 clip-diagonal border-gray-500/30">
          <div className="flex items-center gap-4 mb-6">
            <Skull className="w-8 h-8 text-gray-400" />
            <h3 className="font-display text-2xl text-gray-200 uppercase tracking-widest">Registros de Muerte</h3>
          </div>
          <p className="text-sm text-gray-500 italic">Módulo de estadísticas en desarrollo.</p>
        </div>
      </div>
    </div>
  );
}
