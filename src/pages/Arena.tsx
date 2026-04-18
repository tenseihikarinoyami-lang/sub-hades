import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePlayerStore } from '../store/gameStore';
import { generateTriviaQuestion, TriviaQuestion, speakWithCharon } from '../lib/gemini';
import { rollLoot } from '../lib/rpg';
import { motion, AnimatePresence } from 'motion/react';
import { Swords, ArrowRight, FlaskConical, Gift, Skull } from 'lucide-react';
import { cn } from '../lib/utils';

type FCT = { id: number; text: string; type: 'damage' | 'heal' | 'critical' | 'parry' | 'cursed'; target: 'player' | 'enemy' };

export function Arena() {
  const navigate = useNavigate();
  const { 
    level, currentHp, maxHp, takeDamage, gainXp, addObolos, 
    incrementCombo, resetCombo, combo, equipped, specterClass,
    potions, usePotion, addLoot, equippedPet
  } = usePlayerStore();
  
  const [question, setQuestion] = useState<TriviaQuestion | null>(null);
  const [loading, setLoading] = useState(true);
  const [enemyHp, setEnemyHp] = useState(100 + (level * 10));
  const maxEnemyHp = 100 + (level * 10);
  
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [shake, setShake] = useState(false);
  const [droppedLoot, setDroppedLoot] = useState<any>(null);
  
  // New Mechanics
  const [questionStartTime, setQuestionStartTime] = useState(0);
  const [isCursed, setIsCursed] = useState(false);
  const [fcts, setFcts] = useState<FCT[]>([]);
  const [enemyShield, setEnemyShield] = useState(0);
  
  // New Mechanics for 24 improvements
  const [consecutiveCorrect, setConsecutiveCorrect] = useState(0);
  const [isVulnerable, setIsVulnerable] = useState(false);
  const [weather, setWeather] = useState<'snow' | 'ash' | 'static' | null>(null);
  
  // Prefetching buffer
  const nextQuestionPromise = useRef<Promise<TriviaQuestion> | null>(null);

  const addFct = (text: string, type: FCT['type'], target: 'player' | 'enemy') => {
    const id = Date.now() + Math.random();
    setFcts(prev => [...prev, { id, text, type, target }]);
    setTimeout(() => {
      setFcts(prev => prev.filter(fct => fct.id !== id));
    }, 1500);
  };

  useEffect(() => {
    if (currentHp <= 0) {
      navigate('/');
    }
  }, [currentHp, navigate]);

  const speakQuestion = (text: string) => {
     speakWithCharon(text);
  };

  const getDifficulty = (cursed: boolean) => {
    let diff: 'Fácil' | 'Normal' | 'Difícil' | 'Extrema' | 'Pesadilla' = 'Fácil';
    if (level > 4) diff = 'Normal';
    if (level > 9) diff = 'Difícil';
    if (level > 15) diff = 'Extrema';
    if (level > 25) diff = 'Pesadilla';
    if (cursed) diff = 'Pesadilla';
    return diff;
  };

  const prefetchNextQuestion = () => {
    const willBeCursed = Math.random() < 0.15;
    const diff = getDifficulty(willBeCursed);
    
    // Start fetching and store promise
    nextQuestionPromise.current = generateTriviaQuestion(diff).then(q => {
      // Small hack to attach the cursed state to the prefetched question
      (q as any)._prefetchedCursed = willBeCursed;
      return q;
    });
  };

  const loadQuestion = async () => {
    setLoading(true);
    setSelectedAnswer(null);
    setIsCorrect(null);
    setShowExplanation(false);
    setDroppedLoot(null);
    
    let q: TriviaQuestion;
    
    if (nextQuestionPromise.current) {
        // Await the prefetched question
        q = await nextQuestionPromise.current;
        setIsCursed((q as any)._prefetchedCursed || false);
        nextQuestionPromise.current = null; // consume
    } else {
        // Fallback if no prefetch ready
        const cursed = Math.random() < 0.15;
        setIsCursed(cursed);
        q = await generateTriviaQuestion(getDifficulty(cursed));
    }
    
    setQuestion(q);
    speakQuestion(q.question);
    setQuestionStartTime(Date.now());
    setLoading(false);
    
    // Immediately start prefetching the next one in the background
    prefetchNextQuestion();
  };

  useEffect(() => {
    // Generate new enemy and maybe a shield
    if (Math.random() < 0.2) {
      setEnemyShield(2); // Requires 2 correct answers to break before doing damage
    }
    loadQuestion();
  }, []);

  const handleAnswer = (index: number) => {
    if (selectedAnswer !== null || !question) return;
    
    setSelectedAnswer(index);
    const correct = index === question.correctAnswerIndex;
    setIsCorrect(correct);
    setShowExplanation(true);
    
    const timeTaken = Date.now() - questionStartTime;
    const isParry = correct && timeTaken < 3500;

    if (correct) {
      // Calculate Player Damage
      let baseDamage = 25;
      if (equipped.weapon) baseDamage += equipped.weapon.statBonus;
      if (equipped.ring) baseDamage += equipped.ring.statBonus;
      if (equipped.amulet) baseDamage += equipped.amulet.statBonus;
      if (specterClass === 'violence') baseDamage = Math.floor(baseDamage * 1.2);
      
      let finalDamage = Math.floor((baseDamage + (combo * 5)) * (1 + usePlayerStore.getState()._getGlobalModifiers().damage));
      
      // Vulnerability Window (3 correct trivias in <2s)
      const isFast = timeTaken < 2000;
      const newConsecutiveCorrect = isFast ? consecutiveCorrect + 1 : 0;
      setConsecutiveCorrect(newConsecutiveCorrect);
      
      if (newConsecutiveCorrect >= 3) {
          setIsVulnerable(true);
          // Auto-reset after 5 seconds
          setTimeout(() => setIsVulnerable(false), 5000);
          setConsecutiveCorrect(0);
      }

      if (isVulnerable) finalDamage = Math.floor(finalDamage * 2);
      
      // Parry Modifier
      if (isParry) {
        finalDamage *= 3;
        addFct("¡PARRY PERFECTO!", 'parry', 'player');
        addFct(`-${finalDamage} CRÍTICO`, 'critical', 'enemy');
      } else if (isCursed) {
        finalDamage *= 3;
        addFct(`-${finalDamage} MALDICIÓN`, 'critical', 'enemy');
      } else {
        addFct(`-${finalDamage}`, 'damage', 'enemy');
      }

      if (enemyShield > 0) {
        setEnemyShield(prev => prev - 1);
        finalDamage = 0;
        addFct("ESCUDO ELEMENTAL", 'parry', 'enemy');
      } else if (equippedPet) {
          // Pet laser damage
          const petDmg = Math.floor(finalDamage * 0.15); // 15% of player dmg as pet dmg
          finalDamage += petDmg;
          addFct(`+${petDmg} LÁSER`, 'heal', 'enemy'); // Using heal type for pet assistance
      }
      
      if (isCursed) {
        // Cursed Side effect even on correct
        const effect = Math.random();
        if (effect > 0.5) {
            takeDamage(10);
            addFct("TRIBUTO MALDITO (-10 HP)", 'damage', 'player');
        } else {
            setConsecutiveCorrect(0);
            addFct("AMNESIA CORTA", 'parry', 'player');
        }
      }

      const newEnemyHp = Math.max(0, enemyHp - finalDamage);
      setEnemyHp(newEnemyHp);
      
      incrementCombo();
      gainXp(20);
      addObolos(10);
      
      if (newEnemyHp <= 0) {
        // Loot Drop Chance (40%, or 100% if cursed)
        if (Math.random() < (isCursed ? 1.0 : 0.4)) {
          const loot = rollLoot(level);
          addLoot(loot);
          setDroppedLoot(loot);
        }

        // Memory Fragments (15%)
        if (Math.random() < 0.15) {
           usePlayerStore.getState().addMemoryFragments(1);
        }

        // Stellar Dust (30%)
        if (Math.random() < 0.3) {
           usePlayerStore.getState().addStellarDust(Math.floor(Math.random() * 5) + 1);
        }

        setTimeout(() => {
          setEnemyHp(100 + (level * 10));
          if (Math.random() < 0.2) setEnemyShield(2);
          loadQuestion();
        }, 3000);
      }
    } else {
      resetCombo();
      let enemyDmg = 15 + (level * 2);
      
      if (isCursed) {
        enemyDmg = Math.floor(currentHp * 0.5); // 50% max HP penalty
        addFct("¡CASTIGO MALDITO!", 'cursed', 'player');
      } else {
         addFct("¡FALLASTE!", 'damage', 'player');
      }
      
      addFct(`-${enemyDmg}`, 'damage', 'player');
      takeDamage(enemyDmg);
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  if (loading && !question) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center gap-4">
        <div className="w-12 h-12 border-4 border-hades-primary border-t-transparent rounded-full animate-spin shadow-[0_0_15px_rgba(255,0,60,0.5)]" />
        <p className="text-hades-primary font-display tracking-widest animate-pulse">Invocando Espectro...</p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      {/* Weather Effects */}
      {weather === 'snow' && (
        <div 
          className="absolute inset-0 z-0 bg-white/10 animate-pulse pointer-events-none" 
          style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '20px 20px' }} 
        />
      )}
      {weather === 'ash' && (
        <div className="absolute inset-0 z-0 bg-gray-900/40 animate-bounce pointer-events-none" />
      )}
      {weather === 'static' && (
        <div className="absolute inset-0 z-0 bg-white/5 animate-pulse pointer-events-none mix-blend-overlay" />
      )}

      <motion.div 
        className={cn("max-w-4xl mx-auto space-y-8 relative z-10", shake && "animate-[shake_0.5s_ease-in-out]")}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {/* Combat HUD */}
        <div className="flex justify-between items-center glass-panel p-6 clip-diagonal relative">
        {/* Potion Button */}
        <button 
          onClick={usePotion}
          disabled={potions <= 0 || currentHp >= maxHp}
          className="absolute -top-4 left-1/2 -translate-x-1/2 bg-black border border-green-500/50 text-green-400 px-4 py-1 rounded-full text-xs flex items-center gap-2 hover:bg-green-900/30 disabled:opacity-50 disabled:cursor-not-allowed transition-colors z-10 shadow-[0_0_10px_rgba(34,197,94,0.2)]"
        >
          <FlaskConical className="w-3 h-3" /> Usar Poción ({potions})
        </button>

        {/* Player Side */}
        <div className="flex-1 relative">
          <AnimatePresence>
            {fcts.filter(f => f.target === 'player').map(fct => (
              <motion.div
                key={fct.id}
                initial={{ opacity: 0, y: 0, scale: 0.5 }}
                animate={{ opacity: 1, y: -40, scale: 1.2 }}
                exit={{ opacity: 0 }}
                className={cn(
                  "absolute top-0 right-0 font-display text-2xl drop-shadow-[0_0_8px_black] z-50 pointer-events-none",
                  fct.type === 'damage' ? "text-red-500" :
                  fct.type === 'heal' ? "text-green-500" :
                  fct.type === 'parry' ? "text-yellow-400" :
                  "text-purple-500 text-3xl"
                )}
              >
                {fct.text}
              </motion.div>
            ))}
          </AnimatePresence>
          <div className="flex justify-between mb-2">
            <span className="font-bold text-white">TÚ</span>
            <span className="text-red-500">{currentHp}/{maxHp}</span>
          </div>
          <div className="h-3 bg-gray-900 rounded-full overflow-hidden border border-gray-700">
            <div 
              className="h-full bg-red-600 transition-all duration-300 shadow-[0_0_10px_rgba(220,38,38,0.8)]"
              style={{ width: `${(currentHp / maxHp) * 100}%` }}
            />
          </div>
          <div className="mt-4 relative w-24 h-24 bg-black/50 border border-white/10 rounded-full flex items-center justify-center animate-pulse">
             <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/ryu/200/200')] opacity-50 bg-cover mix-blend-screen rounded-full" />
             <span className="relative z-10 text-[10px] font-bold tracking-widest text-hades-accent drop-shadow-[0_0_5px_black]">TÚ</span>
             {combo > 0 && <div className="absolute inset-x-full left-24 w-12 h-2 bg-gradient-to-r from-red-500 to-transparent blur-sm rounded-full animate-[pulse_0.2s_infinite]" />}
          </div>
          {combo > 1 && (
            <motion.div 
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="mt-2 text-hades-accent font-bold italic"
            >
              ¡COMBO {combo}x!
            </motion.div>
          )}
        </div>

        <div className="px-8 flex flex-col items-center justify-center">
          <Swords className="w-8 h-8 text-gray-500 mb-2" />
          <span className="text-xs text-gray-500 uppercase tracking-widest">VS</span>
        </div>

        {/* Enemy Side */}
        <div className={cn("flex-1 text-right flex flex-col items-end relative transition-colors duration-200", shake ? "bg-red-950/20 border-red-500/20" : "")}>
          <AnimatePresence>
            {fcts.filter(f => f.target === 'enemy').map(fct => (
              <motion.div
                key={fct.id}
                initial={{ opacity: 0, y: 0, scale: 0.5 }}
                animate={{ opacity: 1, y: -40, scale: 1.2 }}
                exit={{ opacity: 0 }}
                className={cn(
                  "absolute top-0 left-0 font-display text-2xl drop-shadow-[0_0_8px_black] z-50 pointer-events-none",
                  fct.type === 'damage' ? "text-white" :
                  fct.type === 'critical' ? "text-yellow-400 text-3xl glow-yellow" :
                  "text-blue-400"
                )}
              >
                {fct.text}
              </motion.div>
            ))}
          </AnimatePresence>
          <div className="flex justify-between w-full mb-2">
            <span className="text-gray-400">{enemyHp}/{maxEnemyHp}</span>
            <span className="font-bold text-white flex items-center gap-2">
              {enemyShield > 0 && <span className="text-blue-400 text-[10px] tracking-widest border border-blue-500/50 px-1 rounded-sm">ESCUDO x{enemyShield}</span>}
              ESPECTRO NV.{level}
            </span>
          </div>
          <div className="w-full h-3 bg-gray-900 rounded-full overflow-hidden border border-gray-700 relative">
            {enemyShield > 0 && <div className="absolute inset-0 bg-blue-500/30 z-10 animate-pulse border border-blue-400" />}
            <div 
              className="h-full bg-hades-primary transition-all duration-300 float-right shadow-[0_0_10px_rgba(255,0,60,0.8)]"
              style={{ width: `${(enemyHp / maxEnemyHp) * 100}%` }}
            />
          </div>
          <div className="mt-4 relative w-24 h-24 bg-black/50 border border-white/10 rounded-full flex items-center justify-center animate-pulse">
             <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/demon/200/200')] opacity-50 bg-cover mix-blend-screen rounded-full" />
             <span className="relative z-10 text-[10px] font-bold tracking-widest text-red-500 drop-shadow-[0_0_5px_black]">ENEMIGO</span>
             {shake && <div className="absolute inset-x-[-50px] right-24 w-12 h-2 bg-gradient-to-l from-purple-500 to-transparent blur-sm rounded-full animate-[pulse_0.2s_infinite]" />}
          </div>
        </div>
      </div>

      {/* Question Area */}
      {question && (
        <div className={cn("glass-panel p-8 clip-diagonal relative overflow-hidden transition-all duration-500", isCursed ? "border-purple-600/50 shadow-[0_0_30px_rgba(147,51,234,0.3)] animate-[pulse_2s_infinite]" : "")}>
          {isCursed && <div className="absolute top-2 right-2 flex items-center gap-2 text-purple-500 animate-pulse"><Skull className="w-5 h-5"/> <span className="text-xs tracking-widest font-bold">PREGUNTA MALDITA</span></div>}
          {loading && (
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm z-10 flex items-center justify-center">
              <div className="w-8 h-8 border-2 border-hades-accent border-t-transparent rounded-full animate-spin" />
            </div>
          )}
          
          <h3 className="text-2xl md:text-3xl font-display mb-8 text-center leading-relaxed">
            {question.question}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {question.options.map((option, index) => {
              let btnClass = "glass-panel p-4 text-left hover:bg-white/5 transition-colors border border-white/10";
              
              if (selectedAnswer !== null) {
                if (index === question.correctAnswerIndex) {
                  btnClass = "glass-panel p-4 text-left bg-green-900/40 border border-green-500 text-green-400 shadow-[inset_0_0_15px_rgba(34,197,94,0.2)]";
                } else if (index === selectedAnswer) {
                  btnClass = "glass-panel p-4 text-left bg-red-900/40 border border-red-500 text-red-400 shadow-[inset_0_0_15px_rgba(239,68,68,0.2)]";
                } else {
                  btnClass = "glass-panel p-4 text-left opacity-50 border border-white/5";
                }
              }

              return (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  disabled={selectedAnswer !== null}
                  className={btnClass}
                >
                  <span className="text-gray-500 mr-4 font-mono">{index + 1}.</span>
                  {option}
                </button>
              );
            })}
          </div>

{/* 
          <AnimatePresence>
            {showExplanation && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mt-8 p-4 bg-black/40 border-l-4 border-hades-accent"
              >
                <p className="text-gray-300 mb-4">{question.explanation}</p>
                
                {droppedLoot && (
                  <div className="mb-4 p-3 bg-yellow-900/20 border border-yellow-500/50 flex items-center gap-3 text-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.2)]">
                    <Gift className="w-5 h-5" />
                    <span>Botín Encontrado: <strong>{droppedLoot.name}</strong> ({droppedLoot.rarity})</span>
                  </div>
                )}

                {enemyHp > 0 && (
                  <button 
                    onClick={loadQuestion}
                    className="flex items-center gap-2 text-hades-accent hover:text-white transition-colors uppercase tracking-widest text-sm font-bold"
                  >
                    Siguiente Pregunta <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>
*/}
        </div>
      )}
      </motion.div>
    </div>
  );
}
