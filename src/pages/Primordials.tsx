import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePlayerStore } from '../store/gameStore';
import { generateTriviaQuestion, TriviaQuestion, speakWithCharon } from '../lib/gemini';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, ArrowRight, Skull, ShieldUser } from 'lucide-react';
import { cn } from '../lib/utils';
import { PRIMORDIALS, PrimordialDef } from '../lib/primordials';

export function Primordials() {
  const navigate = useNavigate();
  const { currentHp, maxHp, takeDamage, memoryFragments, addMemoryFragments, equipped, specterClass, defeatedPrimordials, addDefeatedPrimordial, _getGlobalModifiers } = usePlayerStore();
  
  const [selectedBoss, setSelectedBoss] = useState<PrimordialDef | null>(null);
  const [bossHp, setBossHp] = useState(0);

  const [question, setQuestion] = useState<TriviaQuestion | null>(null);
  const [loading, setLoading] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [shake, setShake] = useState(false);

  useEffect(() => {
    if (currentHp <= 0) {
      alert("Fuiste aplastado por los Primordiales.");
      navigate('/');
    }
  }, [currentHp, navigate]);

  const startCombat = (boss: PrimordialDef) => {
    if (memoryFragments < boss.cost) return;
    
    addMemoryFragments(-boss.cost);
    setSelectedBoss(boss);
    
    // Check if enemy HP is reduced by global effects
    const mods = _getGlobalModifiers();
    const reducedHp = Math.floor(boss.hp * (1 - mods.enemyHpDown));
    setBossHp(reducedHp);
    
    loadQuestion(boss);
  };

  const speakQuestion = (text: string) => {
    speakWithCharon(text);
  };

  const loadQuestion = async (boss: PrimordialDef) => {
    setLoading(true);
    setSelectedAnswer(null);
    setShowExplanation(false);
    
    // Scale difficulty based on boss
    const q = await generateTriviaQuestion(
      boss.difficulty, 
      boss.id === 'caos' 
        ? 'Anime y Videojuegos extremadamente oscuros e indies, datos técnicos raros' 
        : 'Sagas populares de anime, RPGs, lore profundo'
    );
    setQuestion(q);
    speakQuestion(q.question);
    setLoading(false);
  };

  const handleAnswer = (index: number) => {
    if (selectedAnswer !== null || !question || !selectedBoss) return;
    
    setSelectedAnswer(index);
    const correct = index === question.correctAnswerIndex;
    setShowExplanation(true);

    if (correct) {
      let baseDamage = 80;
      if (equipped.weapon) baseDamage += equipped.weapon.statBonus;
      if (equipped.ring) baseDamage += equipped.ring.statBonus;
      if (equipped.amulet) baseDamage += equipped.amulet.statBonus;
      if (specterClass === 'violence') baseDamage = Math.floor(baseDamage * 1.2);
      
      const mods = _getGlobalModifiers();
      baseDamage = Math.floor(baseDamage * (1 + mods.damage));

      const newBossHp = Math.max(0, bossHp - baseDamage);
      setBossHp(newBossHp);
      
      if (newBossHp <= 0) {
        addDefeatedPrimordial(selectedBoss.id, selectedBoss.uniqueLoot);
      }
    } else {
      takeDamage(100); 
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  const nextTurn = () => {
    if (selectedBoss) loadQuestion(selectedBoss);
  };

  if (selectedBoss) {
    if (bossHp <= 0) {
      return (
        <div className={`min-h-[70vh] flex flex-col items-center justify-center text-center p-8 glass-panel ${selectedBoss.theme}`}>
          <ShieldUser className={`w-24 h-24 mb-6 drop-shadow-[0_0_15px_currentColor]`} />
          <h2 className="font-display text-5xl uppercase mb-4">Mito Derrotado</h2>
          <p className="text-gray-400 mb-8 font-bold tracking-widest text-lg">
            ¡Has destruido a {selectedBoss.name}!
            <br/>
            Efecto Global Desbloqueado: <span className="text-white">{selectedBoss.globalEffect.description}</span>
          </p>
          
          <div className="glass-panel border-white/20 p-6 mb-8 bg-black/50">
            <h3 className="text-white font-bold uppercase tracking-widest mb-4">Botín Divino Adquirido</h3>
            <p className="font-display text-2xl text-yellow-400 glow-yellow">{selectedBoss.uniqueLoot.name}</p>
          </div>

          <button onClick={() => navigate('/')} className={`px-8 py-4 uppercase tracking-widest font-bold border transition-colors ${selectedBoss.theme} bg-opacity-20 hover:bg-opacity-40`}>
            Volver al Nexo
          </button>
        </div>
      );
    }

    return (
      <motion.div className={cn("max-w-4xl mx-auto space-y-8 relative", shake && "animate-[shake_0.5s_ease-in-out]")}>
        {/* Boss HUD */}
        <div className={`glass-panel p-6 clip-diagonal border ${selectedBoss.theme} bg-opacity-10`}>
          <div className="flex justify-between items-end mb-4">
            <div>
              <span className="text-xs uppercase tracking-widest font-bold text-gray-400">{selectedBoss.title}</span>
              <h2 className={`font-display text-3xl md:text-5xl uppercase drop-shadow-[0_0_10px_currentColor] ${selectedBoss.theme.split(' ')[0]}`}>{selectedBoss.name}</h2>
            </div>
            <div className="text-right">
               <div className="text-xs font-bold tracking-widest uppercase text-gray-400">Vida Entidad</div>
               <div className={`text-2xl font-bold ${selectedBoss.theme.split(' ')[0]}`}>{bossHp} / {selectedBoss.hp}</div>
            </div>
          </div>
          <div className="relative h-4 bg-gray-900 rounded-full overflow-hidden">
            <div className={`h-full transition-all duration-500 backdrop-brightness-200 ${selectedBoss.theme.split(' ')[0].replace('text-', 'bg-')}`} style={{ width: `${(bossHp / selectedBoss.hp) * 100}%` }} />
          </div>
          
          <div className="mt-4 flex justify-between items-center text-sm font-bold tracking-widest uppercase">
            <span className="text-gray-400">Tu Estado Vital:</span>
            <span className={cn(currentHp < 50 ? "text-red-500 animate-pulse" : "text-green-500")}>
              {currentHp} / {maxHp} HP
            </span>
          </div>
        </div>

        {/* Question Area */}
        <div className="glass-panel p-8 md:p-12 clip-diagonal relative min-h-[300px]">
           {loading && (
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center">
               <div className={`w-12 h-12 border-4 border-t-transparent rounded-full animate-spin ${selectedBoss.theme.split(' ')[0].replace('text-', 'border-')}`} />
               <p className="mt-4 text-xs font-bold tracking-widest uppercase text-gray-400 animate-pulse">Tejiendo el hilo del destino...</p>
            </div>
          )}
          
          {question && (
            <>
              <h3 className="text-2xl md:text-4xl font-display mb-10 text-center leading-tight drop-shadow-[0_2px_2px_rgba(0,0,0,1)] text-white">
                {question.question}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {question.options.map((option, index) => {
                  let btnClass = "glass-panel p-5 text-left transition-colors border border-white/10 hover:bg-white/5 font-bold tracking-wide text-sm md:text-base";
                  
                  if (selectedAnswer !== null) {
                    if (index === question.correctAnswerIndex) {
                      btnClass = "glass-panel p-5 text-left bg-green-900/40 border border-green-500 text-green-400 font-bold";
                    } else if (index === selectedAnswer) {
                      btnClass = "glass-panel p-5 text-left bg-red-900/40 border border-red-500 text-red-400 font-bold";
                    } else {
                      btnClass = "glass-panel p-5 text-left opacity-30 border border-white/5";
                    }
                  }
                  return (
                    <button key={index} onClick={() => handleAnswer(index)} disabled={selectedAnswer !== null} className={btnClass}>
                      <span className={`mr-4 font-mono ${selectedBoss.theme.split(' ')[0]}`}>{index + 1}.</span>
                      {option}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence>
                {showExplanation && (
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className={`mt-8 p-6 bg-black/60 border-l-4 backdrop-blur-md ${selectedBoss.theme}`}>
                    <p className="text-gray-200 mb-6 text-sm md:text-base leading-relaxed font-bold">{question.explanation}</p>
                    <button onClick={nextTurn} className={`w-full flex items-center justify-center gap-2 bg-black bg-opacity-50 border hover:bg-opacity-80 transition-colors uppercase tracking-widest text-sm font-bold py-4 ${selectedBoss.theme}`}>
                      Siguiente Juicio <ArrowRight className="w-5 h-5" />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          )}
        </div>
      </motion.div>
    );
  }

  return (
    <div className="space-y-12 max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="font-display text-4xl md:text-6xl uppercase tracking-widest neon-text-purple mb-4">Dioses y Titanes</h2>
        <p className="text-gray-400 font-bold tracking-widest uppercase">Derrota a las deidades para robar sus pasivas globales.</p>
        <div className="mt-4 inline-flex items-center gap-2 bg-hades-purple/20 px-6 py-2 border border-hades-purple/50 text-hades-purple font-bold uppercase tracking-widest clip-diagonal">
          Fragmentos de Memoria: <span className="text-2xl">{memoryFragments}</span> <Eye className="w-5 h-5" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PRIMORDIALS.map(boss => {
          const canAfford = memoryFragments >= boss.cost;
          const isDefeated = (defeatedPrimordials || []).includes(boss.id);
          
          return (
            <div key={boss.id} className={cn(
               "glass-panel p-8 clip-diagonal border transition-all relative overflow-hidden",
               isDefeated ? "border-green-500/50 bg-green-900/10 grayscale-[50%]" : `${boss.theme} bg-opacity-10 group`
            )}>
              {isDefeated && (
                <div className="absolute top-4 right-4 text-xs font-bold uppercase tracking-widest text-green-500 border border-green-500/50 px-2 py-1 bg-black/50">
                  Derrotado
                </div>
              )}
              
              <div className="flex justify-between items-start mb-6">
                <ShieldUser className={`w-12 h-12 ${isDefeated ? 'text-green-500' : boss.theme.split(' ')[0]} drop-shadow-[0_0_10px_currentColor]`} />
                <span className={`text-xs uppercase font-bold tracking-widest border px-2 py-1 ${isDefeated ? 'text-green-500 border-green-500' : boss.theme}`}>{boss.difficulty}</span>
              </div>
              
              <h3 className={`font-display text-3xl uppercase mb-2 ${isDefeated ? 'text-green-500' : boss.theme.split(' ')[0]}`}>{boss.name}</h3>
              <p className="text-xs uppercase text-gray-400 mb-4 tracking-widest">{boss.title}</p>
              
              <p className="text-gray-300 text-sm h-16">{boss.desc}</p>
              
              <div className="mt-4 p-3 bg-black/40 border border-white/5 h-20">
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-1">Efecto Asimilado si cae:</p>
                <p className={cn("text-xs font-bold", isDefeated ? "text-green-400" : "text-white")}>{boss.globalEffect.description}</p>
              </div>

              <div className="mt-6 border-t border-white/10 pt-6">
                <button
                  onClick={() => startCombat(boss)}
                  disabled={!canAfford && !isDefeated}
                  className={cn(
                    "w-full flex items-center justify-center gap-2 py-4 uppercase tracking-widest text-sm font-bold transition-all",
                    isDefeated ? "bg-green-900/20 border border-green-500 text-green-500 hover:bg-green-900/40" 
                    : canAfford ? `bg-opacity-20 hover:bg-opacity-40 border ${boss.theme} bg-black` : "bg-gray-900 border-gray-800 text-gray-600 cursor-not-allowed"
                  )}
                >
                  <Skull className="w-4 h-4" /> {isDefeated ? "Re-desafiar" : "Desafiar"} ({boss.cost} <Eye className="w-3 h-3 inline" />)
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
