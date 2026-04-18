export interface SkillNode {
  id: string;
  name: string;
  desc: string;
  cost: number;
  x: number;
  y: number;
  connections: string[];
  godTheme?: 'zeus' | 'poseidon' | 'athena' | 'hades' | 'ares';
  type?: 'normal' | 'doubleEdged' | 'blessing';
  buff?: { stat: string, value: number };
  debuff?: { stat: string, value: number };
}

export const SKILL_NODES_CONFIG: SkillNode[] = [
  { id: 'origin', name: 'El Despertar', desc: 'El nodo central del lienzo.', cost: 0, x: 2000, y: 2000, connections: ['zeus_1', 'poseidon_1', 'athena_1', 'ares_1'] },
  
  // Zeus Branch (Top - XP, Combo, Lightning)
  { id: 'zeus_1', name: 'Chispa Divina', desc: '+10% XP', cost: 10, x: 2000, y: 1800, connections: ['zeus_2', 'zeus_blessing'], godTheme: 'zeus' },
  { id: 'zeus_2', name: 'Tormenta de Combo', desc: 'Los Combos otorgan doble bono de daño', cost: 25, x: 1900, y: 1650, connections: [], godTheme: 'zeus' },
  { id: 'zeus_blessing', name: 'Bendición: Ira de Zeus', desc: 'BENDICIÓN: Si fallas una trivia, un rayo bloquea el daño (1 carga por batalla).', cost: 50, type: 'blessing', x: 2100, y: 1650, connections: [], godTheme: 'zeus' },

  // Poseidon Branch (Right - Loot, Shield, Sea)
  { id: 'poseidon_1', name: 'Corriente Fluida', desc: '+15% Botín', cost: 10, x: 2200, y: 2000, connections: ['poseidon_2', 'poseidon_blessing'], godTheme: 'poseidon' },
  { id: 'poseidon_2', name: 'Abismo Insondable', desc: '+20% Vida Máxima', cost: 25, x: 2350, y: 1900, connections: [], godTheme: 'poseidon' },
  { id: 'poseidon_blessing', name: 'Bendición: Marea Alta', desc: 'BENDICIÓN: Iniciáis el combate con un escudo que absorbe el primer ataque.', cost: 50, type: 'blessing', x: 2350, y: 2100, connections: [], godTheme: 'poseidon' },

  // Athena Branch (Bottom - Logic, Parry)
  { id: 'athena_1', name: 'Mente Clara', desc: 'El tiempo para Parry aumenta en 1s', cost: 10, x: 2000, y: 2200, connections: ['athena_2', 'athena_blessing'], godTheme: 'athena' },
  { id: 'athena_2', name: 'Táctica Perfecta', desc: 'El Parry hace x4 daño (en lugar de x3)', cost: 25, x: 2100, y: 2350, connections: [], godTheme: 'athena' },
  { id: 'athena_blessing', name: 'Bendición: Escudo de Égida', desc: 'BENDICIÓN: Tienes 1 oportunidad por combate de borrar una respuesta incorrecta.', cost: 50, type: 'blessing', x: 1900, y: 2350, connections: [], godTheme: 'athena' },

  // Ares Branch (Left - Brutal Damage, Double Edged)
  { id: 'ares_1', name: 'Sed de Sangre', desc: '+15% Daño Base', cost: 10, x: 1800, y: 2000, connections: ['ares_de', 'ares_blessing'], godTheme: 'ares' },
  { 
    id: 'ares_de', 
    name: 'Furia Frenética', 
    desc: '¡DOBLE FILO! +50% Daño, -20% Vida Máxima', 
    cost: 25, 
    x: 1650, 
    y: 1900, 
    connections: [], 
    type: 'doubleEdged',
    buff: { stat: 'damage', value: 0.5 },
    debuff: { stat: 'hp', value: 0.2 },
    godTheme: 'ares'
  },
  { id: 'ares_blessing', name: 'Bendición: Grito de Guerra', desc: 'BENDICIÓN: Al inicio de una vulnerabilidad el enemigo dobla su daño recibido.', cost: 50, type: 'blessing', x: 1650, y: 2100, connections: [], godTheme: 'ares' },
];
