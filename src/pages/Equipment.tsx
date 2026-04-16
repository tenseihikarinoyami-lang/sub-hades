import React from 'react';
import { usePlayerStore } from '../store/gameStore';
import { getRarityColor, Item, ItemType } from '../lib/rpg';
import { Shield, Sword, Gem, Coins, User, HardHat, ChevronsDown, Circle, Triangle } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export function Equipment() {
  const { inventory, equipped, equipItem, unequipItem, sellItem } = usePlayerStore();

  const typeLabels: Record<ItemType, string> = { 
    weapon: 'Arma', 
    head: 'Casco', 
    chest: 'Coraza', 
    legs: 'Piernas', 
    ring: 'Anillo', 
    amulet: 'Amuleto' 
  };

  const typeIcons: Record<ItemType, React.ReactNode> = {
    weapon: <Sword className="w-5 h-5" />,
    head: <HardHat className="w-5 h-5" />,
    chest: <Shield className="w-5 h-5" />,
    legs: <ChevronsDown className="w-5 h-5" />,
    ring: <Circle className="w-5 h-5" />,
    amulet: <Triangle className="w-5 h-5" />,
  };

  const getStatLabel = (type: ItemType) => {
    if (type === 'weapon' || type === 'ring' || type === 'amulet') return 'Util.';
    return 'Vida';
  };

  const renderAvatarSlot = (type: ItemType, className: string) => {
    const item = equipped[type];
    const baseClass = "absolute flex-col items-center justify-center p-2 rounded-full border-2 transition-all duration-300 z-10 w-16 h-16 flex bg-black/60 backdrop-blur-sm cursor-pointer shadow-[0_0_15px_rgba(0,0,0,0.8)]";
    
    if (!item) {
      return (
        <div className={cn(baseClass, "border-white/10 text-white/20 hover:border-white/40 hover:text-white/60", className)}>
           {typeIcons[type]}
           <span className="text-[8px] uppercase mt-1 opacity-50">{typeLabels[type]}</span>
        </div>
      );
    }

    return (
      <div 
        className={cn(baseClass, getRarityColor(item.rarity), "hover:scale-110", className)}
        onClick={() => unequipItem(type)}
        title={`Desequipar ${item.name}`}
      >
         <div className="absolute -inset-2 rounded-full opacity-20 animate-pulse bg-current" />
         {typeIcons[type]}
         <span className="text-[8px] uppercase mt-1 leading-none text-white truncate max-w-[50px] font-bold">{item.name.split(' ')[0]}</span>
      </div>
    );
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4 border-b border-hades-primary/30 pb-4">
        <h2 className="font-display text-3xl uppercase tracking-widest neon-text-primary">Armería Espectral</h2>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left: Avatar Viewer */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="w-full max-w-md aspect-[3/4] relative glass-panel clip-hex border-hades-primary/20 flex items-center justify-center bg-black/40 overflow-hidden">
            
            {/* Holographic Background effects */}
            <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/cyber/600/800')] opacity-5 mix-blend-screen" />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-hades-primary/20 to-transparent" />
            
            {/* Styled Silhouette */}
            <svg className="absolute w-[60%] h-[80%] text-hades-primary opacity-20 drop-shadow-[0_0_15px_rgba(255,0,60,0.5)]" viewBox="0 0 100 200" fill="currentColor">
               <polygon points="50,10 70,30 65,50 85,80 75,120 60,190 40,190 25,120 15,80 35,50 30,30" />
               <circle cx="50" cy="20" r="12" />
               {/* scanline overlay for the body */}
            </svg>

            <div className="absolute inset-0 scanlines opacity-50 mix-blend-overlay pointer-events-none" />

            {/* Layout Slots */}
            {renderAvatarSlot('head', "top-[10%] left-1/2 -translate-x-1/2")}
            {renderAvatarSlot('amulet', "top-[25%] left-1/2 translate-x-[40px] !w-12 !h-12")}
            {renderAvatarSlot('chest', "top-[38%] left-1/2 -translate-x-1/2")}
            {renderAvatarSlot('weapon', "top-[45%] left-[10%]")}
            {renderAvatarSlot('ring', "top-[50%] right-[15%] !w-12 !h-12")}
            {renderAvatarSlot('legs', "top-[70%] left-1/2 -translate-x-1/2")}

          </div>
          <p className="mt-4 text-xs font-bold text-gray-500 uppercase tracking-widest text-center">
            Esquema Biomecánico. Haz clic en un nodo lleno para desequipar.
          </p>
        </div>

        {/* Right: Inventory */}
        <div className="lg:col-span-7">
          <h3 className="font-display text-2xl uppercase tracking-widest text-white mb-6 border-b border-white/10 pb-2">Inventario</h3>
          
          {inventory.length === 0 ? (
            <div className="glass-panel p-12 text-center text-gray-500 clip-diagonal">
              <Sword className="w-12 h-12 mx-auto mb-4 opacity-20" />
              Tu inventario está vacío. Derrota espectros y dioses para adquirir botín.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[800px] overflow-y-auto pr-2 custom-scrollbar">
              <AnimatePresence>
                {inventory.map((item) => {
                  const isEquipped = equipped[item.type]?.id === item.id;
                  const sellValue = item.rarity === 'bronze' ? 10 : item.rarity === 'silver' ? 50 : item.rarity === 'gold' ? 200 : 1000;
                  
                  return (
                    <motion.div 
                      key={item.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      layout
                      className={cn(
                        "glass-panel p-4 clip-diagonal border-l-4 relative group", 
                        getRarityColor(item.rarity),
                        isEquipped ? "bg-white/5 opacity-50" : "hover:bg-white/5 transition-colors"
                      )}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h4 className={cn("font-bold text-sm", getRarityColor(item.rarity))} title={item.name}>
                          {item.name.length > 20 ? item.name.substring(0, 18) + '...' : item.name}
                        </h4>
                        <div className="flex items-center gap-1 opacity-70">
                           {typeIcons[item.type]}
                        </div>
                      </div>
                      
                      <div className="flex justify-between text-xs text-gray-400 mb-4 font-bold tracking-widest">
                        <span>NV. {item.level}</span>
                        <span className="text-hades-accent">
                          +{item.statBonus} {getStatLabel(item.type)}
                        </span>
                      </div>
                      
                      <div className="flex justify-between items-center mt-auto pt-3 border-t border-white/5">
                        <button
                          onClick={() => sellItem(item.id)}
                          disabled={isEquipped}
                          className="flex items-center gap-1 text-[10px] uppercase font-bold text-yellow-500 hover:text-yellow-400 disabled:opacity-30 transition-colors"
                        >
                          <Coins className="w-3 h-3" /> {sellValue}
                        </button>
                        
                        {isEquipped ? (
                          <span className="text-[10px] text-green-500 uppercase tracking-widest font-bold">Instalado</span>
                        ) : (
                          <button
                            onClick={() => equipItem(item)}
                            className="text-[10px] uppercase font-bold tracking-widest text-white hover:text-hades-accent transition-colors border border-white/20 px-3 py-1 bg-white/5 hover:bg-white/10"
                          >
                            Acoplar
                          </button>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
