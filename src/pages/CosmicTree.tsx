import React, { useRef } from 'react';
import { usePlayerStore } from '../store/gameStore';
import { motion } from 'motion/react';
import { Sparkles, X, Lock, Unlock } from 'lucide-react';
import { cn } from '../lib/utils';
import { useNavigate } from 'react-router-dom';
import { SKILL_NODES_CONFIG as SKILL_NODES, SkillNode } from '../lib/skillNodes';

export function CosmicTree() {
  const { stellarDust, skillNodesUnlocked, unlockSkillNode } = usePlayerStore();
  const constraintsRef = useRef(null);
  const navigate = useNavigate();

  const handleUnlock = (node: SkillNode) => {
    if (skillNodesUnlocked.includes(node.id)) return;
    if (stellarDust < node.cost) {
      alert("No tienes suficiente Polvo Estelar.");
      return;
    }
    
    // Check connections (must have at least one connected node unlocked, except for origin which is free/default)
    if (node.id !== 'origin') {
      const hasConnection = SKILL_NODES.some(n => 
        skillNodesUnlocked.includes(n.id) && 
        (n.connections.includes(node.id) || node.connections.includes(n.id))
      );
      if (!hasConnection) {
        alert("Debes desbloquear un nodo adyacente primero.");
        return;
      }
    }

    usePlayerStore.getState().addStellarDust(-node.cost);
    usePlayerStore.setState(state => ({
      ...state,
      skillNodesUnlocked: [...state.skillNodesUnlocked, node.id]
    }));
  };

  // Ensure 'origin' is always unlocked initially
  React.useEffect(() => {
    if (!skillNodesUnlocked.includes('origin')) {
      usePlayerStore.setState(state => ({
        ...state,
        skillNodesUnlocked: [...state.skillNodesUnlocked, 'origin']
      }));
    }
  }, [skillNodesUnlocked]);

  return (
    <div className="fixed inset-0 z-50 bg-black overflow-hidden flex flex-col">
      {/* Texture Background - Lost Canvas Style */}
      <div className="absolute inset-0 z-0 opacity-40 mix-blend-overlay pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/canvas-orange.png')]" />
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-yellow-900/40 via-red-900/20 to-black pointer-events-none" />

      {/* Header */}
      <div className="relative z-20 flex justify-between items-center p-6 bg-black/60 backdrop-blur-md border-b border-yellow-600/30">
        <div>
          <h2 className="font-display text-4xl uppercase tracking-widest text-yellow-500 drop-shadow-[0_0_10px_rgba(234,179,8,0.8)]">El Lienzo Perdido</h2>
          <p className="text-gray-300 tracking-widest text-sm italic font-serif">Pinta tu destino con Polvo Estelar...</p>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex flex-col items-end">
             <span className="text-xs uppercase tracking-widest text-gray-400">Polvo Estelar</span>
             <span className="font-display text-2xl text-yellow-300 drop-shadow-[0_0_5px_yellow] flex items-center gap-2">
               {stellarDust} <Sparkles className="w-5 h-5" />
             </span>
          </div>
          <button 
            onClick={() => navigate('/')}
            className="p-3 bg-black/50 border border-white/20 hover:bg-white/10 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-white" />
          </button>
        </div>
      </div>

      {/* Draggable Canvas Area */}
      <div ref={constraintsRef} className="flex-1 relative overflow-hidden bg-[#1a0f0a] cursor-grab active:cursor-grabbing">
        <motion.div 
          drag 
          dragConstraints={constraintsRef}
          className="absolute w-[4000px] h-[4000px]"
          style={{ top: -1500, left: -1500 }} // Start somewhat centered on 2000x2000
        >
          {/* SVG for drawing lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
            {SKILL_NODES.map(node => {
               return node.connections.map(targetId => {
                 const target = SKILL_NODES.find(n => n.id === targetId);
                 if (!target) return null;
                 
                 const isUnlocked = skillNodesUnlocked.includes(node.id) && skillNodesUnlocked.includes(target.id);
                 
                 return (
                   <line 
                     key={`${node.id}-${target.id}`}
                     x1={node.x} 
                     y1={node.y} 
                     x2={target.x} 
                     y2={target.y} 
                     stroke={isUnlocked ? "rgba(234,179,8,0.8)" : "rgba(255,255,255,0.1)"}
                     strokeWidth={isUnlocked ? 4 : 2}
                     strokeDasharray={isUnlocked ? "none" : "10,10"}
                   />
                 );
               });
            })}
          </svg>

          {/* Nodes */}
          {SKILL_NODES.map(node => {
            const isUnlocked = skillNodesUnlocked.includes(node.id);
            const isOrigin = node.id === 'origin';
            
            const hasConnection = isOrigin || SKILL_NODES.some(n => 
              skillNodesUnlocked.includes(n.id) && 
              (n.connections.includes(node.id) || node.connections.includes(n.id))
            );
            
            const canUnlock = !isUnlocked && hasConnection && stellarDust >= node.cost;

            let bgColor = "bg-yellow-600";
            let borderColor = "border-yellow-300";
            let shadowColor = "shadow-[0_0_30px_rgba(234,179,8,0.8)]";
            
            if (node.godTheme === 'zeus') { bgColor = "bg-blue-600"; borderColor = "border-blue-300"; shadowColor="shadow-[0_0_30px_rgba(59,130,246,0.8)]"; }
            else if (node.godTheme === 'poseidon') { bgColor = "bg-cyan-600"; borderColor = "border-cyan-300"; shadowColor="shadow-[0_0_30px_rgba(6,182,212,0.8)]"; }
            else if (node.godTheme === 'athena') { bgColor = "bg-yellow-800"; borderColor = "border-yellow-100"; shadowColor="shadow-[0_0_30px_rgba(253,224,71,0.8)]"; }
            else if (node.godTheme === 'ares') { bgColor = "bg-red-700"; borderColor = "border-red-400"; shadowColor="shadow-[0_0_30px_rgba(239,68,68,0.8)]"; }

            if (node.type === 'doubleEdged') { bgColor = "bg-red-900"; borderColor="border-red-600"; shadowColor="shadow-[0_0_30px_rgba(153,27,27,0.8)]"; }
            if (node.type === 'blessing') { bgColor = "bg-white"; borderColor="border-yellow-500"; shadowColor="shadow-[0_0_30px_rgba(255,255,255,0.8)]"; }

            return (
              <div 
                key={node.id}
                className={cn(
                  "absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2",
                  isUnlocked ? "z-20" : "z-10"
                )}
                style={{ left: node.x, top: node.y }}
              >
                <button
                  onClick={() => handleUnlock(node)}
                  disabled={isUnlocked || (!hasConnection && !isOrigin)}
                  className={cn(
                    "w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 relative group",
                    isUnlocked 
                      ? `${bgColor} border-4 ${borderColor} ${shadowColor}`
                      : canUnlock 
                        ? (node.type === 'doubleEdged' ? "bg-red-950 border-2 border-red-500/50 hover:bg-red-900/30 cursor-pointer shadow-[0_0_15px_rgba(239,68,68,0.3)] animate-pulse" : "bg-hades-bg border-2 border-gray-500/50 hover:bg-gray-800/80 cursor-pointer animate-pulse")
                        : "bg-black border-2 border-white/10 opacity-50 cursor-not-allowed"
                  )}
                >
                  {isUnlocked ? <Unlock className={cn("w-6 h-6", node.type === 'blessing' ? "text-yellow-600" : "text-white")} /> : <Lock className="w-6 h-6 text-gray-500" />}
                  
                  {/* Tooltip */}
                  <div className="absolute top-full mt-4 left-1/2 -translate-x-1/2 w-64 p-4 bg-black/95 border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none backdrop-blur-md">
                     <h4 className={cn("font-bold uppercase tracking-widest text-sm mb-2", isUnlocked ? "text-white" : "text-gray-300")}>{node.name}</h4>
                     <p className="text-gray-400 text-xs mb-3 italic">"{node.desc}"</p>
                     {!isUnlocked && (
                       <p className={cn("text-xs font-bold", stellarDust >= node.cost ? "text-yellow-400" : "text-red-500")}>
                         Costo: {node.cost} Polvo Estelar
                       </p>
                     )}
                     {node.godTheme && <p className="text-[10px] text-gray-500 mt-2 uppercase tracking-widest">Patrón: {node.godTheme}</p>}
                     {isUnlocked && <p className="text-xs text-green-400 font-bold mt-2">DESBLOQUEADO</p>}
                  </div>
                </button>
              </div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
