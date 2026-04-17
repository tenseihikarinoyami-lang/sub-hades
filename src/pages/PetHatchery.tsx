import React, { useState } from 'react';
import { usePlayerStore } from '../store/gameStore';
import { motion, AnimatePresence } from 'motion/react';
import { Egg, Sparkles, X } from 'lucide-react';
import { cn } from '../lib/utils';
import { useNavigate } from 'react-router-dom';

const PET_TYPES = [
  { id: 'drone', name: 'Dron Observador', element: 'Tech', dmg: 5 },
  { id: 'wolf', name: 'Lobo Biónico', element: 'Cibernético', dmg: 10 },
  { id: 'phoenix', name: 'Fénix Miniatura', element: 'Plasma', dmg: 15 },
];

export function PetHatchery() {
  const { pets, unlockPet, equippedPet, equipPet } = usePlayerStore();
  const [hatching, setHatching] = useState(false);
  const [result, setResult] = useState<any>(null);
  const navigate = useNavigate();

  const handleHatch = () => {
    setHatching(true);
    setResult(null);

    setTimeout(() => {
      const pet = PET_TYPES[Math.floor(Math.random() * PET_TYPES.length)];
      unlockPet({ id: Date.now().toString(), name: pet.name, passiveType: 'damage', power: pet.dmg });
      setResult(pet);
      setHatching(false);
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto p-8">
      <div className="flex justify-between items-center mb-12">
        <h2 className="font-display text-4xl neon-text-primary uppercase tracking-widest">Cámara de Incubación</h2>
        <button onClick={() => navigate('/')} className="text-gray-400 hover:text-white"><X /></button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="glass-panel p-8 flex flex-col items-center justify-center text-center">
          <Egg className={cn("w-32 h-32 text-hades-accent mb-8", hatching ? "animate-bounce" : "animate-pulse")} />
          <h3 className="text-2xl font-display mb-4">Huevo Cósmico</h3>
          <p className="text-gray-400 mb-8">Un huevo que pulsa con energía sintética.</p>
          <button 
            onClick={handleHatch}
            disabled={hatching}
            className="px-8 py-4 bg-hades-accent/20 border border-hades-accent rounded-full hover:bg-hades-accent/40"
          >
            {hatching ? "Incubando..." : "Hacer Eclosionar"}
          </button>
        </div>

        <div className="glass-panel p-8">
          <h3 className="font-display text-2xl mb-6">Tus Compañeros</h3>
          <div className="space-y-4">
             {pets.map(pet => (
                <div key={pet.id} className="flex items-center justify-between p-4 bg-black/50 border border-white/10">
                   <div>
                     <p className="font-bold">{pet.name}</p>
                     <p className="text-xs text-gray-400">Daño Pasivo: {pet.power}</p>
                   </div>
                   <button 
                     onClick={() => equipPet(pet)}
                     className={cn("px-4 py-2 rounded-full", equippedPet?.id === pet.id ? "bg-green-900/50" : "bg-white/10")}
                   >
                     {equippedPet?.id === pet.id ? "Equipado" : "Equipar"}
                   </button>
                </div>
             ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {result && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed inset-0 flex items-center justify-center bg-black/80 z-50 p-8"
          >
            <div className="glass-panel p-12 text-center max-w-md">
              <Sparkles className="w-16 h-16 text-yellow-400 mx-auto mb-6" />
              <h2 className="text-3xl font-display uppercase tracking-widest mb-4">¡Nacimiento!</h2>
              <p>Has descubierto un nuevo compañero: <strong className="text-hades-accent">{result.name}</strong></p>
              <button onClick={() => setResult(null)} className="mt-8 px-6 py-2 bg-white/10">Continuar</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
