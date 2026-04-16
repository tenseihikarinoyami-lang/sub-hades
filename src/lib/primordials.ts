import { Item } from './rpg';

export interface GlobalEffect {
  type: 'global_damage' | 'global_hp' | 'global_xp' | 'global_vendor_discount' | 'global_loot_rarity' | 'global_enemy_hp_down';
  value: number; // e.g., 0.1 for 10%
  description: string;
}

export interface PrimordialDef {
  id: string;
  name: string;
  title: string;
  theme: string; // CSS Classes
  cost: number; // Memory fragments
  difficulty: 'Difícil' | 'Extrema' | 'Pesadilla';
  hp: number;
  desc: string;
  globalEffect: GlobalEffect;
  uniqueLoot: Item;
}

export const PRIMORDIALS: PrimordialDef[] = [
  {
    id: 'chronos', name: 'Chronos', title: 'Dios del Tiempo', theme: 'text-amber-500 border-amber-500', cost: 1, difficulty: 'Extrema', hp: 1500,
    desc: 'Dueño del tiempo. Sus ataques merman tu esperanza.',
    globalEffect: { type: 'global_enemy_hp_down', value: 0.05, description: '-5% Vida de todos los Enemigos' },
    uniqueLoot: { id: 'l_chronos', name: 'Guadaña Temporal', type: 'weapon', rarity: 'divine', statBonus: 120, level: 20 }
  },
  {
    id: 'caos', name: 'Caos', title: 'La Nada Primordial', theme: 'text-purple-600 border-purple-600', cost: 3, difficulty: 'Pesadilla', hp: 2000,
    desc: 'El origen de todo. Preguntas de universos caóticos y oscuros.',
    globalEffect: { type: 'global_damage', value: 0.1, description: '+10% Daño Global' },
    uniqueLoot: { id: 'l_caos', name: 'Esencia del Vacio', type: 'amulet', rarity: 'divine', statBonus: 50, level: 25 } // 50% multiplier!
  },
  {
    id: 'tartarus', name: 'Tártaro', title: 'Abismo Encarnado', theme: 'text-red-700 border-red-700', cost: 5, difficulty: 'Pesadilla', hp: 3000,
    desc: 'La prisión más profunda. Soporta el abismo.',
    globalEffect: { type: 'global_hp', value: 0.15, description: '+15% Vida Máxima Global' },
    uniqueLoot: { id: 'l_tartarus', name: 'Coraza Abismal', type: 'chest', rarity: 'divine', statBonus: 200, level: 30 }
  },
  {
    id: 'nyx', name: 'Nyx', title: 'Diosa de la Noche', theme: 'text-indigo-400 border-indigo-400', cost: 2, difficulty: 'Extrema', hp: 1200,
    desc: 'Incluso Zeus le teme. Envuelve el mundo en oscuridad.',
    globalEffect: { type: 'global_loot_rarity', value: 0.1, description: '+10% Suerte Extra de Botín Divino' },
    uniqueLoot: { id: 'l_nyx', name: 'Manto de la Noche Estrellada', type: 'chest', rarity: 'divine', statBonus: 150, level: 22 }
  },
  {
    id: 'erebus', name: 'Érebo', title: 'Oscuridad Profunda', theme: 'text-gray-600 border-gray-600', cost: 1, difficulty: 'Difícil', hp: 1000,
    desc: 'La personificación de la oscuridad y las sombras.',
    globalEffect: { type: 'global_vendor_discount', value: 0.2, description: '-20% Costo en Forja y Pociones' },
    uniqueLoot: { id: 'l_erebus', name: 'Cáliz de Sombras', type: 'amulet', rarity: 'gold', statBonus: 30, level: 15 }
  },
  {
    id: 'gaia', name: 'Gaia', title: 'Madre Tierra', theme: 'text-emerald-500 border-emerald-500', cost: 3, difficulty: 'Extrema', hp: 2500,
    desc: 'Madre de los Titanes. Su resistencia es absoluta.',
    globalEffect: { type: 'global_hp', value: 0.20, description: '+20% Vida Máxima Global' },
    uniqueLoot: { id: 'l_gaia', name: 'Égida Terrestre', type: 'chest', rarity: 'divine', statBonus: 180, level: 28 }
  },
  {
    id: 'uranus', name: 'Urano', title: 'Padre Cielo', theme: 'text-cyan-300 border-cyan-300', cost: 2, difficulty: 'Extrema', hp: 1800,
    desc: 'Dueño del firmamento antes de ser derrocado.',
    globalEffect: { type: 'global_xp', value: 0.15, description: '+15% Ganancia de Experiencia Global' },
    uniqueLoot: { id: 'l_urano', name: 'Lanza Celestial', type: 'weapon', rarity: 'divine', statBonus: 140, level: 25 }
  },
  {
    id: 'pontus', name: 'Ponto', title: 'El Mar Primordial', theme: 'text-blue-600 border-blue-600', cost: 1, difficulty: 'Difícil', hp: 1100,
    desc: 'Fluye sin forma, destruye con presión.',
    globalEffect: { type: 'global_vendor_discount', value: 0.1, description: '-10% Costo General' },
    uniqueLoot: { id: 'l_ponto', name: 'Tridente de las Mareas', type: 'weapon', rarity: 'gold', statBonus: 90, level: 15 }
  },
  {
    id: 'ourea', name: 'Ourea', title: 'Las Montañas', theme: 'text-orange-900 border-orange-900', cost: 1, difficulty: 'Difícil', hp: 1400,
    desc: 'Defensa impenetrable e inamovible.',
    globalEffect: { type: 'global_hp', value: 0.1, description: '+10% Vida Máxima Global' },
    uniqueLoot: { id: 'l_ourea', name: 'Roca Inmutable', type: 'legs', rarity: 'gold', statBonus: 100, level: 18 }
  },
  { id: 'aether', name: 'Aether', title: 'La Luz Pura', theme: 'text-yellow-200 border-yellow-200', cost: 2, difficulty: 'Extrema', hp: 1600, desc: 'Luz cegadora del alto cielo.', globalEffect: { type: 'global_damage', value: 0.08, description: '+8% Daño Global' }, uniqueLoot: { id: 'l_ae', name: 'Arco Lumínico', type: 'weapon', rarity: 'divine', statBonus: 130, level: 24 } },
  { id: 'hemera', name: 'Hemera', title: 'El Día', theme: 'text-yellow-400 border-yellow-400', cost: 1, difficulty: 'Difícil', hp: 1000, desc: 'Diosa del amanecer y el día.', globalEffect: { type: 'global_xp', value: 0.10, description: '+10% EXP Global' }, uniqueLoot: { id: 'l_hem', name: 'Báculo Radiante', type: 'amulet', rarity: 'gold', statBonus: 25, level: 19 } },
  { id: 'thalassa', name: 'Talasa', title: 'Espíritu del Mar', theme: 'text-cyan-600 border-cyan-600', cost: 1, difficulty: 'Difícil', hp: 950, desc: 'Las olas calmas antes de la tormenta.', globalEffect: { type: 'global_loot_rarity', value: 0.05, description: '+5% Suerte de Botín Divino' }, uniqueLoot: { id: 'l_thal', name: 'Perla de las Profundidades', type: 'amulet', rarity: 'gold', statBonus: 20, level: 14 } },
  { id: 'ananke', name: 'Ananké', title: 'Compañera del Tiempo', theme: 'text-gray-300 border-gray-300', cost: 3, difficulty: 'Pesadilla', hp: 2200, desc: 'Inevitable como el destino. Ataques fatales.', globalEffect: { type: 'global_enemy_hp_down', value: 0.10, description: '-10% Vida Enemiga Global' }, uniqueLoot: { id: 'l_ana', name: 'Huso del Destino', type: 'weapon', rarity: 'divine', statBonus: 180, level: 29 } },
  { id: 'phanes', name: 'Fanes', title: 'Procreador', theme: 'text-pink-400 border-pink-400', cost: 2, difficulty: 'Extrema', hp: 1700, desc: 'El primer nacido de lo cósmico.', globalEffect: { type: 'global_xp', value: 0.20, description: '+20% EXP Global' }, uniqueLoot: { id: 'l_phan', name: 'Huevo Cósmico', type: 'amulet', rarity: 'divine', statBonus: 40, level: 26 } },
  { id: 'moros', name: 'Moros', title: 'Diosa del Destino Maldito', theme: 'text-red-900 border-red-900', cost: 2, difficulty: 'Extrema', hp: 1900, desc: 'Ella condena a héroes y dioses.', globalEffect: { type: 'global_damage', value: 0.05, description: '+5% Daño Global' }, uniqueLoot: { id: 'l_mor', name: 'Cuchilla Fatal', type: 'weapon', rarity: 'divine', statBonus: 160, level: 25 } },
  { id: 'hypnos', name: 'Hypnos', title: 'Dios del Sueño', theme: 'text-indigo-200 border-indigo-200', cost: 1, difficulty: 'Difícil', hp: 1100, desc: 'Te sumirá en el sueño eterno si fallas.', globalEffect: { type: 'global_vendor_discount', value: 0.15, description: '-15% Costo General' }, uniqueLoot: { id: 'l_hyp', name: 'Polvo de Amapola', type: 'amulet', rarity: 'gold', statBonus: 30, level: 20 } },
  { id: 'thanatos', name: 'Thanatos', title: 'Dios de la Muerte', theme: 'text-zinc-600 border-zinc-600', cost: 4, difficulty: 'Pesadilla', hp: 2500, desc: 'Muerte segura para los indignos.', globalEffect: { type: 'global_damage', value: 0.15, description: '+15% Daño Global' }, uniqueLoot: { id: 'l_tha', name: 'Guadaña de la Muerte', type: 'weapon', rarity: 'divine', statBonus: 220, level: 30 } },
  { id: 'nemesis', name: 'Némesis', title: 'Venganza Divina', theme: 'text-rose-600 border-rose-600', cost: 2, difficulty: 'Extrema', hp: 1650, desc: 'El karma castigará tus fallos.', globalEffect: { type: 'global_xp', value: 0.1, description: '+10% EXP Global' }, uniqueLoot: { id: 'l_nem', name: 'Balanza del Karma', type: 'amulet', rarity: 'divine', statBonus: 35, level: 23 } },
  { id: 'eris', name: 'Eris', title: 'Diosa de la Discordia', theme: 'text-fuchsia-600 border-fuchsia-600', cost: 1, difficulty: 'Difícil', hp: 1200, desc: 'Desata el caos entre tus opciones.', globalEffect: { type: 'global_loot_rarity', value: 0.15, description: '+15% Suerte de Botín' }, uniqueLoot: { id: 'l_eri', name: 'Manzana Dorada', type: 'amulet', rarity: 'gold', statBonus: 20, level: 16 } },
  { id: 'keres', name: 'Keres', title: 'Espíritus de Muerte Violenta', theme: 'text-red-800 border-red-800', cost: 2, difficulty: 'Extrema', hp: 1800, desc: 'Garras sangrientas desgarran tu alma.', globalEffect: { type: 'global_damage', value: 0.07, description: '+7% Daño Global' }, uniqueLoot: { id: 'l_ker', name: 'Garras Sangrientas', type: 'weapon', rarity: 'divine', statBonus: 145, level: 24 } },
  { id: 'moirai', name: 'Las Moiras', title: 'Tejedoras del Destino', theme: 'text-slate-300 border-slate-300', cost: 5, difficulty: 'Pesadilla', hp: 3500, desc: 'Cloto, Láquesis y Átropos. Las que cortan el hilo de la vida.', globalEffect: { type: 'global_hp', value: 0.30, description: '+30% Vida Máxima Global' }, uniqueLoot: { id: 'l_moi', name: 'Hilo de la Vida', type: 'amulet', rarity: 'divine', statBonus: 100, level: 35 } } // Special 100% obolos bonus
];
