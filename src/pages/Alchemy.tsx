import React, { useState } from 'react';
import { usePlayerStore } from '../store/gameStore';
import { motion, AnimatePresence } from 'motion/react';
import { FlaskConical, ShieldAlert, Zap, HeartPulse, Droplet, Coins } from 'lucide-react';
import { cn } from '../lib/utils';
import { Item } from '../lib/rpg';

const RECIPES = [
  { id: 'potion_heal', name: 'Elixir de Vida', desc: 'Restaura 3 pociones comunes.', cost: 50, itemCost: 2, icon: HeartPulse, color: 'text-red-500' },
  { id: 'essence_dmg', name: 'Breabaje de Furia', desc: 'Convierte ítems chatarra en +5 Polvo Estelar.', cost: 20, itemCost: 1, icon: Zap, color: 'text-yellow-500' },
  { id: 'elixir_gold', name: 'Transmutación Midas', desc: 'Convierte ítems en Óbolos (x100).', cost: 10, itemCost: 3, icon: Coins, color: 'text-yellow-300' } // Will fix icon import below
];

export function Alchemy() {
  const { inventory, obolos, potions, stellarDust, expandInventory } = usePlayerStore(); // Will map custom actions later
  const [selectedItems, setSelectedItems] = useState<Item[]>([]);
  
  const toggleItem = (item: Item) => {
    if (selectedItems.find(i => i.id === item.id)) {
      setSelectedItems(selectedItems.filter(i => i.id !== item.id));
    } else {
      setSelectedItems([...selectedItems, item]);
    }
  };

  const handleCraft = (recipe: typeof RECIPES[0]) => {
     if (selectedItems.length < recipe.itemCost) {
         alert(`Necesitas seleccionar al menos ${recipe.itemCost} ítems como sacrificio.`);
         return;
     }
     
     // Use store to execute...
     alert(`¡Alquimia Exitosa! Has creado: ${recipe.name}. (Funcionalidad en desarrollo)`);
     setSelectedItems([]);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">
      <header className="mb-12 border-b border-green-900/30 pb-6 flex items-center justify-between">
        <div>
          <h2 className="font-display text-4xl uppercase tracking-widest text-green-500 drop-shadow-[0_0_10px_rgba(34,197,94,0.5)] flex items-center gap-4">
            <FlaskConical className="w-10 h-10" /> Laboratorio Alquímico
          </h2>
          <p className="text-gray-400 font-bold tracking-widest uppercase mt-2">Pagarás con sangre y recuerdos muertos.</p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Inventory Selection */}
        <div className="glass-panel p-6 clip-diagonal border border-white/10">
          <h3 className="font-display text-2xl uppercase text-white mb-6">Sacrificios ({selectedItems.length})</h3>
          <div className="grid grid-cols-4 sm:grid-cols-5 gap-3 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
            {inventory.length === 0 && <p className="text-gray-500 col-span-full">No tienes objetos para sacrificar.</p>}
            {inventory.map(item => {
              const isSelected = selectedItems.some(i => i.id === item.id);
              return (
                <button
                  key={item.id}
                  onClick={() => toggleItem(item)}
                  className={cn(
                    "aspect-square flex flex-col items-center justify-center p-2 border transition-all relative overflow-hidden",
                    isSelected ? "border-green-500 bg-green-500/20" : "border-white/10 bg-black/40 hover:border-white/30"
                  )}
                >
                  {isSelected && <div className="absolute inset-0 bg-green-400/10 animate-pulse pointer-events-none" />}
                  <span className={cn(
                    "text-xl mb-1", 
                    item.rarity === 'bronze' ? 'text-gray-400' : 
                    item.rarity === 'silver' ? 'text-gray-200' : 
                    item.rarity === 'gold' ? 'text-yellow-400' : 
                    item.rarity === 'divine' ? 'text-red-500 glow-red' : 'text-gray-400'
                  )}>
                    {item.type === 'weapon' ? '⚔️' : item.type === 'ring' || item.type === 'amulet' ? '💍' : '🛡️'}
                  </span>
                  <p className="text-[9px] text-center uppercase tracking-wider truncate w-full text-gray-300">{item.name}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Recipes */}
        <div className="space-y-6">
           <h3 className="font-display text-2xl uppercase text-white">Fórmulas</h3>
           {RECIPES.map(recipe => (
             <div key={recipe.id} className="glass-panel p-6 border border-white/10 relative overflow-hidden group">
                 <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <recipe.icon className={cn("w-24 h-24", recipe.color)} />
                 </div>
                 
                 <div className="relative z-10 flex flex-col gap-4">
                    <div>
                       <h4 className={cn("font-display text-2xl uppercase tracking-widest", recipe.color)}>{recipe.name}</h4>
                       <p className="text-gray-400 text-sm font-bold tracking-widest mt-1">{recipe.desc}</p>
                    </div>

                    <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-gray-500">
                       <span className={cn(selectedItems.length >= recipe.itemCost ? "text-green-400" : "text-red-400")}>
                           Costo: {recipe.itemCost} Objetos
                       </span>
                    </div>

                    <button 
                       onClick={() => handleCraft(recipe)}
                       className={cn(
                           "py-3 w-full border font-bold uppercase tracking-widest clip-diagonal transition-colors mt-2",
                           selectedItems.length >= recipe.itemCost
                              ? "bg-green-900/20 border-green-500 text-green-400 hover:bg-green-800/40 hover:neon-text-primary"
                              : "bg-black border-white/10 text-gray-600 cursor-not-allowed"
                       )}
                    >
                       Transmutar
                    </button>
                 </div>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
}
