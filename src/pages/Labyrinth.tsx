import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePlayerStore } from '../store/gameStore';
import { generateTriviaQuestion, TriviaQuestion } from '../lib/gemini';
import { motion, AnimatePresence } from 'motion/react';
import { Zap, ArrowRight, Skull, ShieldUser } from 'lucide-react';
import { cn } from '../lib/utils';
import { rollLoot } from '../lib/rpg';

export function Labyrinth() {
  const navigate = useNavigate();
  const { currentHp, maxHp, takeDamage, gainXp, addObolos, addLoot, addMemoryFragments } = usePlayerStore();
  
  const [room, setRoom] = useState(1);
  const maxRooms = 20;

  const [question, setQuestion] = useState<TriviaQuestion | null>(null);
  const [loading, setLoading] = useState(true);
  
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [shake, setShake] = useState(false);
  const [runFailed, setRunFailed] = useState(false);
  const [runSuccess, setRunSuccess] = useState(false);
  const [reward, setReward] = useState<any>(null);

  useEffect(() => {
    if (currentHp <= 0) {
      setRunFailed(true);
    }
  }, [currentHp]);

  const speakQuestion = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const msg = new SpeechSynthesisUtterance(text);
      msg.lang = 'es-ES';
      msg.rate = 0.95;
      msg.pitch = 0.3; 
      window.speechSynthesis.speak(msg);
    }
  };

  const loadQuestion = async () => {
    setLoading(true);
    setSelectedAnswer(null);
    setShowExplanation(false);
    
    // Difficulty scales based on room
    let diff: 'Fácil' | 'Normal' | 'Difícil' | 'Extrema' = 'Fácil';
    if (room > 5) diff = 'Normal';
    if (room > 10) diff = 'Difícil';
    if (room > 15) diff = 'Extrema';

    const q = await generateTriviaQuestion(diff, 'Anime, Manga y Videojuegos de Culto o Difíciles');
    setQuestion(q);
    speakQuestion(q.question);
    setLoading(false);
  };

  useEffect(() => {
    if (!runFailed && !runSuccess) {
      loadQuestion();
    }
  }, [room, runFailed, runSuccess]);

  const handleAnswer = (index: number) => {
    if (selectedAnswer !== null || !question) return;
    
    setSelectedAnswer(index);
    const correct = index === question.correctAnswerIndex;
    setShowExplanation(true);

    if (correct) {
      gainXp(10 * room); // Exponential-ish XP
      addObolos(5 * room);
      
      if (room === maxRooms) {
        // Run successful
        const loot1 = rollLoot(20);
        const loot2 = rollLoot(20);
        loot1.rarity = 'divine'; // Guaranteed divine for clearing 
        addLoot(loot1);
        addLoot(loot2);
        addMemoryFragments(1); // 1 fragment for clearing
        setReward({ loot1, loot2, memory: 1 });
        setRunSuccess(true);
      }
    } else {
      // In Labyrinth, damage is much higher and scales with room
      takeDamage(20 + (room * 3));
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  const nextRoom = () => {
    if (room < maxRooms) {
      setRoom(r => r + 1);
    }
  };

  const exit = () => {
    navigate('/');
  };

  if (runFailed) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-8 glass-panel border-red-500/50">
        <Skull className="w-24 h-24 text-red-500 mb-6 drop-shadow-[0_0_15px_rgba(255,0,0,0.8)]" />
        <h2 className="font-display text-5xl uppercase text-red-500 mb-4">El Laberinto te ha consumido</h2>
        <p className="text-gray-400 mb-8 font-bold tracking-widest text-lg">Has caído en la Sala {room}</p>
        <button onClick={exit} className="px-8 py-4 bg-red-900/40 text-red-100 hover:bg-red-800/60 uppercase tracking-widest font-bold border border-red-500 transition-colors">
          Retirada
        </button>
      </div>
    );
  }

  if (runSuccess) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-8 glass-panel border-yellow-500/50">
        <ShieldUser className="w-24 h-24 text-yellow-500 mb-6 drop-shadow-[0_0_15px_rgba(234,179,8,0.8)]" />
        <h2 className="font-display text-5xl uppercase text-yellow-500 mb-4">Has Conquistado el Laberinto</h2>
        <p className="text-gray-400 mb-8 font-bold tracking-widest text-lg">Has sobrevivido a las 20 Salas</p>
        
        {reward && (
           <div className="glass-panel p-6 border-yellow-500/30 mb-8">
             <h3 className="text-white font-bold tracking-widest uppercase mb-4">Recompensas Obtenidas:</h3>
             <ul className="text-left text-sm space-y-2 text-gray-300 font-bold">
               <li className="text-hades-accent">• {reward.loot1.name} (Divino)</li>
               <li className="text-yellow-400">• {reward.loot2.name}</li>
               <li className="text-hades-purple">• +{reward.memory} Fragmento de Memoria</li>
             </ul>
           </div>
        )}

        <button onClick={exit} className="px-8 py-4 bg-yellow-900/40 text-yellow-100 hover:bg-yellow-800/60 uppercase tracking-widest font-bold border border-yellow-500 transition-colors">
          Reclamar y Volver
        </button>
      </div>
    );
  }

  return (
    <motion.div 
      className={cn("max-w-4xl mx-auto space-y-8 relative", shake && "animate-[shake_0.5s_ease-in-out]")}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* HUD Laberinto */}
      <div className="glass-panel p-6 clip-diagonal border-yellow-500/30">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2 text-yellow-500 font-bold tracking-wider uppercase text-sm md:text-base">
            <Zap className="w-6 h-6" />
            <span>Sala del Laberinto</span>
          </div>
          <span className="font-display text-2xl md:text-3xl text-white drop-shadow-[0_0_8px_white]">{room} / {maxRooms}</span>
        </div>
        
        <div className="relative h-2 bg-gray-900 rounded-full overflow-hidden border border-yellow-500/20">
          <div 
            className="h-full bg-yellow-500 transition-all duration-500 shadow-[0_0_10px_rgba(234,179,8,0.8)]"
            style={{ width: `${(room / maxRooms) * 100}%` }}
          />
        </div>

        <div className="mt-4 flex justify-between items-center text-sm font-bold tracking-widest uppercase">
          <span className="text-gray-400">Estado Vital:</span>
          <span className={cn(currentHp < maxHp * 0.3 ? "text-red-500 animate-pulse" : "text-green-500")}>
            {currentHp} / {maxHp} HP
          </span>
        </div>
      </div>

      {question ? (
        <div className="glass-panel p-6 md:p-10 clip-diagonal relative">
          {loading && (
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-10 flex items-center justify-center">
               <div className="flex flex-col items-center gap-4">
                 <div className="w-10 h-10 border-4 border-yellow-500 border-t-transparent rounded-full animate-spin" />
                 <p className="text-yellow-500 font-display tracking-widest animate-pulse">Abriendo siguiente sala...</p>
               </div>
            </div>
          )}

          <h3 className="text-2xl md:text-4xl font-display mb-10 text-center leading-tight drop-shadow-[0_2px_2px_rgba(0,0,0,1)]">
            {question.question}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {question.options.map((option, index) => {
              let btnClass = "glass-panel p-5 text-left transition-colors border border-white/10 hover:bg-white/5 font-bold tracking-wide text-sm md:text-base";
              
              if (selectedAnswer !== null) {
                if (index === question.correctAnswerIndex) {
                  btnClass = "glass-panel p-5 text-left bg-green-900/40 border border-green-500 text-green-400 shadow-[inset_0_0_20px_rgba(34,197,94,0.3)] font-bold";
                } else if (index === selectedAnswer) {
                  btnClass = "glass-panel p-5 text-left bg-red-900/40 border border-red-500 text-red-400 shadow-[inset_0_0_20px_rgba(239,68,68,0.3)] font-bold";
                } else {
                  btnClass = "glass-panel p-5 text-left opacity-30 border border-white/5";
                }
              }

              return (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  disabled={selectedAnswer !== null}
                  className={btnClass}
                >
                  <span className="text-yellow-500 mr-4 font-mono">{index + 1}.</span>
                  {option}
                </button>
              );
            })}
          </div>

          <AnimatePresence>
            {showExplanation && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 p-6 bg-black/60 border-l-4 border-yellow-500 backdrop-blur-md"
              >
                <p className="text-gray-200 mb-6 text-sm md:text-base leading-relaxed font-bold">{question.explanation}</p>
                
                {room < maxRooms && (
                  <button 
                    onClick={nextRoom}
                    className="w-full flex items-center justify-center gap-2 bg-yellow-500/20 text-yellow-500 border border-yellow-500/50 hover:bg-yellow-500/40 transition-colors uppercase tracking-widest text-sm font-bold py-4"
                  >
                    Avanzar a la Sala {room + 1} <ArrowRight className="w-5 h-5" />
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ) : (
         <div className="h-[40vh] flex flex-col items-center justify-center gap-4 glass-panel clip-diagonal border-yellow-500/30">
            <div className="w-12 h-12 border-4 border-yellow-500 border-t-transparent rounded-full animate-spin shadow-[0_0_15px_rgba(234,179,8,0.5)]" />
            <p className="text-yellow-500 font-display tracking-widest animate-pulse">Generando Laberinto...</p>
         </div>
      )}
    </motion.div>
  );
}
