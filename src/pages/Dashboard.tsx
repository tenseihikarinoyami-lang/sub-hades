import { Link } from 'react-router-dom';
import { usePlayerStore } from '../store/gameStore';
import { motion } from 'motion/react';
import { Swords, Trophy, Flame, ShieldAlert, Zap, Map, Eye } from 'lucide-react';
import { cn } from '../lib/utils';

export function Dashboard() {
  const { level, maxCombo, obolos, memoryFragments, triviasWon, stellarDust } = usePlayerStore();

  return (
    <div className="flex flex-col gap-12 pt-8">
      {/* Spectacular Hero Section */}
      <section className="relative w-full overflow-hidden rounded-sm">
        <div className="absolute inset-0 bg-gradient-to-tr from-hades-primary/20 via-hades-bg to-hades-purple/20 pointer-events-none" />
        <div className="relative z-10 flex flex-col items-center text-center gap-8 py-16 px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-4"
          >
            <h2 className="font-display text-5xl md:text-7xl lg:text-[7rem] uppercase tracking-wider neon-text-primary leading-none">
              El Inframundo<br/>Despierta
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto text-lg md:text-xl font-bold tracking-widest uppercase mt-6 drop-shadow-[0_2px_2px_rgba(0,0,0,1)]">
              Anime. Manga. Videojuegos.
              <br/><span className="text-hades-accent text-sm">Prueba tu conocimiento para sobrevivir al abismo.</span>
            </p>
          </motion.div>
        </div>
      </section>

      {/* Modes Bento Grid */}
      <section className="col-span-1">
        <h3 className="font-display text-3xl uppercase tracking-[0.2em] neon-text-accent mb-8 border-b border-hades-accent/30 pb-4">
          Selección de Destino
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[250px]">
          
          {/* Arena - Main PvE */}
          <Link to="/arena" className="lg:col-span-2 relative group overflow-hidden glass-panel clip-diagonal hover:border-hades-primary/80 transition-all duration-500">
            <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/underworld/800/600')] bg-cover bg-center opacity-20 mix-blend-luminosity group-hover:opacity-40 group-hover:scale-105 transition-all duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-hades-bg via-hades-bg/80 to-transparent" />
            <div className="relative z-10 h-full p-8 flex flex-col justify-end">
              <Swords className="w-12 h-12 text-hades-primary mb-4 drop-shadow-[0_0_10px_rgba(255,0,60,0.8)]" />
              <h4 className="font-display text-4xl uppercase tracking-widest text-white group-hover:neon-text-primary transition-all">Arena de Almas</h4>
              <p className="text-gray-400 mt-2 font-bold tracking-widest uppercase text-sm">Combate PvE Infinito • Botín • Experiencia</p>
            </div>
            <div className="absolute top-4 right-4 bg-hades-primary/20 text-hades-primary border border-hades-primary/50 px-3 py-1 text-xs font-bold tracking-widest uppercase">
              Activo
            </div>
          </Link>

          {/* Labyrinth */}
          <Link to="/labyrinth" className="relative group overflow-hidden glass-panel clip-diagonal hover:border-yellow-500/80 transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-900/20 to-transparent opacity-50 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10 h-full p-6 flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <Zap className="w-10 h-10 text-yellow-500 drop-shadow-[0_0_10px_rgba(234,179,8,0.8)]" />
                <span className="text-xs font-bold tracking-widest uppercase text-yellow-500 border border-yellow-500/30 px-2 py-1 bg-yellow-500/10">Roguelike</span>
              </div>
              <div>
                <h4 className="font-display text-2xl uppercase tracking-widest text-white group-hover:text-yellow-500 transition-colors">Laberinto del Tártaro</h4>
                <p className="text-gray-400 mt-2 text-xs font-bold tracking-widest uppercase">20 Salas • Sin Curación • Recompensa Épica</p>
              </div>
            </div>
          </Link>

          {/* Campaign */}
          <Link to="/campaign" className="relative group overflow-hidden glass-panel clip-diagonal hover:border-blue-500/80 transition-all duration-500">
             <div className="absolute inset-0 bg-gradient-to-bl from-blue-900/20 to-transparent opacity-50 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10 h-full p-6 flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <Map className="w-10 h-10 text-blue-500 drop-shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
                <span className="text-xs font-bold tracking-widest uppercase text-blue-500 border border-blue-500/30 px-2 py-1 bg-blue-500/10">Historia</span>
              </div>
              <div>
                <h4 className="font-display text-2xl uppercase tracking-widest text-white group-hover:text-blue-500 transition-colors">Campeones Caídos</h4>
                <p className="text-gray-400 mt-2 text-xs font-bold tracking-widest uppercase">El Descenso • Jefes Fijos</p>
              </div>
            </div>
          </Link>

          {/* Secret Bosses */}
          <Link to="/primordials" className="lg:col-span-2 relative group overflow-hidden glass-panel clip-diagonal hover:border-hades-purple/80 transition-all duration-500">
             <div className="absolute inset-0 bg-gradient-to-r from-hades-purple/20 to-transparent opacity-50 group-hover:opacity-100 transition-opacity" />
             <div className="relative z-10 h-full p-6 flex flex-col justify-between">
               <div className="flex justify-between items-start">
                 <ShieldAlert className="w-10 h-10 text-hades-purple drop-shadow-[0_0_10px_rgba(168,85,247,0.8)]" />
                 <span className="text-xs font-bold tracking-widest uppercase text-hades-purple border border-hades-purple/30 px-2 py-1 bg-hades-purple/10">Extremo</span>
               </div>
               <div>
                 <h4 className="font-display text-2xl uppercase tracking-widest text-white group-hover:text-hades-purple transition-colors">Primordiales</h4>
                 <p className="text-gray-400 mt-2 text-xs font-bold tracking-widest uppercase">Jefes Ocultos • Efectos Globales</p>
               </div>
             </div>
          </Link>

          {/* Bestiary entrance */}
          <Link to="/bestiary" className="relative group overflow-hidden glass-panel clip-diagonal hover:border-white/50 transition-all duration-500">
             <div className="absolute inset-0 bg-gradient-to-tr from-gray-800/50 to-black opacity-50 group-hover:opacity-80 transition-opacity" />
             <div className="relative z-10 h-full p-6 flex flex-col justify-between">
                <Trophy className="w-10 h-10 text-white" />
                <h4 className="font-display text-2xl uppercase tracking-widest text-white group-hover:text-yellow-500 transition-colors">Bestiario</h4>
             </div>
          </Link>
        </div>
      </section>

      {/* Stats Board */}
      <section className="mt-8 border-t border-white/10 pt-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="glass-panel p-4 text-center border-hades-primary/20">
            <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Nivel General</p>
            <p className="text-3xl font-display text-white">{level}</p>
          </div>
          <div className="glass-panel p-4 text-center border-yellow-500/20">
            <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Combo Máximo</p>
            <p className="text-3xl font-display text-yellow-500">{maxCombo}</p>
          </div>
          <div className="glass-panel p-4 text-center border-hades-accent/20">
            <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Trivias Superadas</p>
            <p className="text-3xl font-display text-hades-accent">{triviasWon}</p>
          </div>
          <div className="glass-panel p-4 text-center border-hades-purple/20">
            <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Fragmentos</p>
            <p className="text-3xl font-display text-hades-purple">{memoryFragments}</p>
          </div>
          <div className="glass-panel p-4 text-center border-yellow-200/20">
            <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Polvo Estelar</p>
            <p className="text-3xl font-display text-yellow-200">{stellarDust}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
