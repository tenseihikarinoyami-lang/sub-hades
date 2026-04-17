export interface SkillNode {
  id: string;
  name: string;
  desc: string;
  cost: number;
  x: number;
  y: number;
  connections: string[];
  type?: 'normal' | 'doubleEdged';
  buff?: { stat: string, value: number };
  debuff?: { stat: string, value: number };
}

export const SKILL_NODES_CONFIG: SkillNode[] = [
  { id: 'origin', name: 'El Despertar', desc: 'El nodo central del lienzo.', cost: 0, x: 2000, y: 2000, connections: ['dmg_1', 'hp_1', 'vampyr', 'de_1'] },
  { id: 'dmg_1', name: 'Trazo de Sangre', desc: '+10% Daño Base', cost: 5, x: 2000, y: 1800, connections: ['dmg_2', 'crit_1'] },
  { id: 'hp_1', name: 'Lienzo Resistente', desc: '+15% Vida Máxima', cost: 5, x: 1800, y: 2000, connections: ['hp_2'] },
  { id: 'vampyr', name: 'Path of the Vampyr', desc: 'Al ganar Óbolos en combate, te curas un 10% de tu Vida Máxima.', cost: 15, x: 2200, y: 2000, connections: ['vampyr_2'] },
  
  { 
    id: 'de_1', 
    name: 'Furia Frenética', 
    desc: '¡DOBLE FILO! +50% Daño, -10% Vida Máxima', 
    type: 'doubleEdged',
    buff: { stat: 'damage', value: 0.5 },
    debuff: { stat: 'hp', value: 0.1 },
    cost: 20, 
    x: 2200, 
    y: 1800, 
    connections: [] 
  },
  
  { id: 'dmg_2', name: 'Color Escarlata', desc: '+15% Daño Base', cost: 10, x: 2000, y: 1600, connections: [] },
  { id: 'crit_1', name: 'Pintura Letal', desc: '+10% Probabilidad Crítica', cost: 12, x: 2200, y: 1800, connections: [] },
  { id: 'hp_2', name: 'Óleo Divino', desc: '+20% Vida Máxima', cost: 10, x: 1600, y: 2000, connections: [] },
  { id: 'vampyr_2', name: 'Sed Inmortal', desc: 'Aumenta el robo de vida por Óbolos al 25%.', cost: 25, x: 2400, y: 2000, connections: [] },
  { id: 'cosmos_1', name: 'Inspiración Profunda', desc: '+20% Ganancia de Polvo Estelar', cost: 15, x: 1800, y: 1800, connections: ['dmg_1', 'hp_1'] },
];
