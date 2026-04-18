import { ReactNode, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { usePlayerStore } from '../store/gameStore';
import { Skull, Coins, Shield, Zap, Swords, Anvil, Sparkles, Map, Eye, User, Hexagon, Network, Egg, FlaskConical } from 'lucide-react';
import { cn } from '../lib/utils';

export function Layout({ children }: { children: ReactNode }) {
  const { level, currentHp, maxHp, obolos, xp, memoryFragments, playerName, stellarDust, equippedTitle, checkAndResetQuests } = usePlayerStore();
  const location = useLocation();

  useEffect(() => {
    checkAndResetQuests();
  }, [checkAndResetQuests]);

  const xpNeeded = level * 100;
  const xpPercent = (xp / xpNeeded) * 100;
  const hpPercent = (currentHp / maxHp) * 100;

  const navLinks = [
    { path: '/', label: 'Nexo', icon: <Skull className="w-4 h-4" /> },
    { path: '/profile', label: 'Almas', icon: <User className="w-4 h-4" /> },
    { path: '/arena', label: 'Arena', icon: <Swords className="w-4 h-4" /> },
    { path: '/campaign', label: 'Descenso', icon: <Map className="w-4 h-4" /> },
    { path: '/labyrinth', label: 'Laberinto', icon: <Zap className="w-4 h-4" /> },
    { path: '/primordials', label: 'Primordiales', icon: <Eye className="w-4 h-4" /> },
    { path: '/equipment', label: 'Arsenal', icon: <Shield className="w-4 h-4" /> },
    { path: '/forge', label: 'Fragua', icon: <Anvil className="w-4 h-4" /> },
    { path: '/alchemy', label: 'Alquimia', icon: <FlaskConical className="w-4 h-4" /> },
    { path: '/cosmos', label: 'Cosmos', icon: <Sparkles className="w-4 h-4" /> },
    { path: '/altar', label: 'Altar', icon: <Hexagon className="w-4 h-4" /> },
    { path: '/pets', label: 'Incubadora', icon: <Egg className="w-4 h-4" /> },
    { path: '/tree', label: 'Lienzo', icon: <Network className="w-4 h-4" /> },
  ];

  const hideHeader = location.pathname === '/start' || location.pathname === '/tree';

  return (
    <div className="min-h-screen flex flex-col relative z-0">
      {/* Dynamic Background Atmosphere */}
      <div className="absolute inset-0 atmosphere z-[-1]" />
      <div className="fixed inset-0 scanlines z-50 pointer-events-none opacity-40 mix-blend-overlay" />

      {/* Header */}
      {!hideHeader && (
        <header className="glass-panel border-b border-hades-primary/40 p-4 sticky top-0 z-40 shadow-[0_10px_30px_rgba(255,0,60,0.1)]">
          <div className="max-w-7xl mx-auto flex flex-col xl:flex-row justify-between items-center gap-6">
            
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative w-14 h-14 flex items-center justify-center">
              <div className="absolute inset-2 bg-hades-primary blur-md opacity-50 group-hover:opacity-100 group-hover:scale-125 transition-all duration-500 rounded-full" />
              <svg viewBox="0 0 100 100" className="w-full h-full text-white relative z-10 drop-shadow-[0_0_15px_rgba(255,0,60,1)] transition-transform duration-700 group-hover:rotate-180">
                {/* Outer geometric halo */}
                <path d="M50 5 L95 50 L50 95 L5 50 Z" stroke="currentColor" strokeWidth="2" fill="none" />
                <path d="M50 15 L85 50 L50 85 L15 50 Z" stroke="rgba(255,0,60,1)" strokeWidth="1" fill="rgba(255,0,60,0.2)" />
                
                {/* Inner eye / core */}
                <path d="M30 50 Q50 30 70 50 Q50 70 30 50" stroke="currentColor" strokeWidth="3" fill="none" />
                <circle cx="50" cy="50" r="8" fill="currentColor" />
                
                {/* Orbit mechanics */}
                <circle cx="50" cy="50" r="22" stroke="rgba(0,240,255,0.8)" strokeWidth="1.5" strokeDasharray="4 6" fill="none" className="animate-[spin_4s_linear_infinite]" />
              </svg>
            </div>
            <div>
              <h1 className="font-display text-4xl tracking-[0.2em] neon-text-primary uppercase leading-none">
                Hades<span className="text-white text-3xl">-108</span>
              </h1>
              <p className="text-[10px] uppercase tracking-[0.3em] font-bold mt-1 text-hades-accent max-w-[200px] truncate">
                {equippedTitle ? `[${equippedTitle}] ` : ''}
                {playerName}
              </p>
            </div>
          </Link>
          
          {/* Player Quick Stats */}
          <div className="flex flex-wrap items-center justify-center gap-3 md:gap-6 text-xs md:text-base glass-panel px-3 md:px-6 py-2 clip-diagonal w-full xl:w-auto">
            <div className="flex items-center gap-1 md:gap-2">
              <span className="text-gray-400 font-bold tracking-widest text-[10px] md:text-xs">LVL</span>
              <span className="font-display font-bold text-white text-xl md:text-2xl drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">{level}</span>
            </div>
            
            <div className="flex flex-col w-20 md:w-36 gap-1 md:gap-1.5">
              <div className="flex justify-between text-[8px] md:text-[10px] font-bold tracking-widest uppercase">
                <span className="text-hades-accent">Cosmos</span>
                <span className="text-gray-300">{Math.floor(xp)}/{xpNeeded}</span>
              </div>
              <div className="h-1.5 md:h-2 bg-black/80 rounded-full overflow-hidden border border-hades-accent/30 shadow-[inset_0_0_5px_rgba(0,0,0,1)]">
                <div 
                  className="h-full bg-hades-accent transition-all duration-500 shadow-[0_0_10px_rgba(0,240,255,0.8)]"
                  style={{ width: `${Math.min(100, xpPercent)}%` }}
                />
              </div>
            </div>

            <div className="flex flex-col w-20 md:w-36 gap-1 md:gap-1.5">
              <div className="flex justify-between text-[8px] md:text-[10px] font-bold tracking-widest uppercase">
                <span className="text-red-500">Alma</span>
                <span className="text-gray-300">{Math.floor(currentHp)}/{maxHp}</span>
              </div>
              <div className="h-1.5 md:h-2 bg-black/80 rounded-full overflow-hidden border border-red-500/30 shadow-[inset_0_0_5px_rgba(0,0,0,1)]">
                <div 
                  className="h-full bg-red-600 transition-all duration-500 shadow-[0_0_10px_rgba(255,0,0,0.8)]"
                  style={{ width: `${Math.max(0, Math.min(100, hpPercent))}%` }}
                />
              </div>
            </div>

            <div className="flex items-center gap-2 md:gap-4 border-l border-white/10 pl-2 md:pl-4">
              <div className="flex flex-col items-center">
                <span className="text-[8px] md:text-[10px] text-gray-500 uppercase tracking-widest">Óbolos</span>
                <div className="flex items-center gap-1 text-yellow-400">
                  <Coins className="w-3 h-3 md:w-4 md:h-4 shadow-yellow-400/50" />
                  <span className="font-bold text-sm md:text-lg">{obolos}</span>
                </div>
              </div>
              
              <div className="flex flex-col items-center">
                <span className="text-[8px] md:text-[10px] text-gray-500 uppercase tracking-widest">Fragmentos</span>
                <div className="flex items-center gap-1 text-hades-purple glow-purple">
                  <Eye className="w-3 h-3 md:w-4 md:h-4 shadow-purple-500/50" />
                  <span className="font-bold text-sm md:text-lg neon-text-purple">{memoryFragments}</span>
                </div>
              </div>

               <div className="flex flex-col items-center hidden sm:flex">
                <span className="text-[8px] md:text-[10px] text-gray-500 uppercase tracking-widest">Polvo Est.</span>
                <div className="flex items-center gap-1 text-yellow-200">
                  <Sparkles className="w-3 h-3 md:w-4 md:h-4 shadow-yellow-200/50" />
                  <span className="font-bold text-sm md:text-lg">{stellarDust}</span>
                </div>
              </div>
            </div>
          </div>
          </div>
          
          {/* Navigation Bar */}
          <div className="max-w-7xl mx-auto mt-4 md:mt-6 flex overflow-x-auto pb-2 md:pb-0 md:flex-wrap justify-start md:justify-center gap-2 md:gap-4 snap-x [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    "flex-shrink-0 snap-center flex items-center gap-2 px-4 md:px-5 py-2 md:py-2.5 text-[10px] md:text-sm uppercase tracking-[0.2em] font-bold transition-all duration-300 clip-diagonal relative group overflow-hidden",
                    isActive 
                      ? "text-white neon-border bg-hades-primary/20" 
                      : "text-gray-400 border border-white/5 hover:border-hades-primary/40 hover:text-white hover:bg-hades-primary/10"
                  )}
                >
                  <span className="relative z-10 flex items-center gap-2">
                    <span className={cn("transition-colors duration-300", isActive ? "text-hades-primary" : "text-gray-500 group-hover:text-hades-primary")}>
                      {link.icon}
                    </span>
                    {link.label}
                  </span>
                </Link>
              )
            })}
          </div>
        </header>
      )}

      {/* Main Content */}
      <main className={cn("flex-1 relative w-full z-10", !hideHeader ? "p-4 md:p-8 max-w-7xl mx-auto" : "")}>
        {children}
      </main>
      
      {/* Footer */}
      <footer className="glass-panel border-t border-hades-primary/20 p-6 text-center z-10 mt-12 outline-none">
        <p className="text-[11px] uppercase tracking-[0.4em] text-gray-400 font-bold mb-2">HADES-108 // Sistema Cósmico</p>
        <p className="text-[10px] text-gray-600 tracking-widest">Base de datos: Mitología, Anime, Videojuegos. Nivel de Riesgo: Extremo.</p>
      </footer>
    </div>
  );
}
