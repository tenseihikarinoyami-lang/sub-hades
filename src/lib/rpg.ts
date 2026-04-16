export type Rarity = 'bronze' | 'silver' | 'gold' | 'divine';
export type ItemType = 'weapon' | 'head' | 'chest' | 'legs' | 'ring' | 'amulet';
export type SpecterClass = 'none' | 'violence' | 'defense' | 'wisdom';

export interface Item {
  id: string;
  name: string;
  type: ItemType;
  rarity: Rarity;
  statBonus: number; // Weapon/Ring/Amulet -> Damage/Utility... Head/Chest/Legs -> HP
  level: number;
}

const PRE_W = ['Espadón', 'Katana', 'Guadaña', 'Rifle', 'Lanza', 'Dagas', 'Garras', 'Báculo', 'Sable', 'Alabarda', 'Martillo', 'Cuchilla', 'Tridente', 'Estoque', 'Mazo'];
const PRE_H = ['Casco', 'Yelmo', 'Corona', 'Diadema', 'Aura', 'Visor', 'Máscara', 'Capucha', 'Velo', 'Tocado'];
const PRE_C = ['Armadura', 'Peto', 'Coraza', 'Túnica', 'Manto', 'Abrigo', 'Traje', 'Égida', 'Cota', 'Harness'];
const PRE_L = ['Grebas', 'Pantalones', 'Botas', 'Guardas', 'Escarpes', 'Zapatos', 'Vendajes', 'Polainas', 'Armadura Inferior'];
const PRE_R = ['Anillo', 'Sello', 'Sortija', 'Banda', 'Aro'];
const PRE_A = ['Amuleto', 'Collar', 'Colgante', 'Reliquia', 'Talismán', 'Ojo', 'Cadena', 'Gema', 'Emblema'];

const ADJ_MID = ['de Luz', 'del Vacio', 'Cibernético', 'de Sangre', 'Demoníaco', 'Divino', 'de Plasma', 'de Neón', 'del Caos', 'Estelar', 'Oscuro', 'Maldito', 'Sagrado', 'Mecánico', 'Orgánico', 'Cuántico', 'del Abismo', 'Fantasma', 'de Dragón', 'Titánico'];
const SUF_END = ['de los Caídos', 'del Oráculo', 'del Inframundo', 'de los Primordiales', 'del Nexo', 'de la Verdad', 'de la Mentoría', 'del Cosmos', 'de la Estrella', 'del Horizonte', 'de las Pléyades', 'de los Ecos', 'de la Locura', 'del Juicio', 'de Exilio'];

export function rollLoot(playerLevel: number): Item {
  const typeRoll = Math.random();
  let type: ItemType;
  if (typeRoll < 0.2) type = 'weapon';
  else if (typeRoll < 0.35) type = 'head';
  else if (typeRoll < 0.55) type = 'chest';
  else if (typeRoll < 0.70) type = 'legs';
  else if (typeRoll < 0.85) type = 'ring';
  else type = 'amulet';

  const rarityRoll = Math.random();
  let rarity: Rarity = 'bronze';
  let statMultiplier = 1;

  if (rarityRoll > 0.95) { rarity = 'divine'; statMultiplier = 5; }
  else if (rarityRoll > 0.8) { rarity = 'gold'; statMultiplier = 2.5; }
  else if (rarityRoll > 0.5) { rarity = 'silver'; statMultiplier = 1.5; }

  let nounArr: string[];
  if (type === 'weapon') nounArr = PRE_W;
  else if (type === 'head') nounArr = PRE_H;
  else if (type === 'chest') nounArr = PRE_C;
  else if (type === 'legs') nounArr = PRE_L;
  else if (type === 'ring') nounArr = PRE_R;
  else nounArr = PRE_A;

  const noun = nounArr[Math.floor(Math.random() * nounArr.length)];
  const mid = ADJ_MID[Math.floor(Math.random() * ADJ_MID.length)];
  const end = Math.random() > 0.5 ? ' ' + SUF_END[Math.floor(Math.random() * SUF_END.length)] : '';

  const baseStat = (type === 'ring' || type === 'amulet') ? 8 : (type === 'weapon' || type === 'chest') ? 20 : 12; 
  const statBonus = Math.floor(baseStat * statMultiplier * (1 + playerLevel * 0.15));

  return {
    id: Math.random().toString(36).substring(2, 11),
    name: `${noun} ${mid}${end}`,
    type,
    rarity,
    statBonus,
    level: playerLevel
  };
}

export function getRarityColor(rarity: Rarity): string {
  switch (rarity) {
    case 'bronze': return 'text-orange-400 border-orange-400/50';
    case 'silver': return 'text-gray-300 border-gray-300/50';
    case 'gold': return 'text-yellow-400 border-yellow-400/50 border-glow-yellow';
    case 'divine': return 'text-hades-accent border-hades-accent/50 drop-shadow-[0_0_8px_rgba(0,240,255,0.8)] border-glow-cyan';
    default: return 'text-white border-white/50';
  }
}

export function getUpgradeCost(item: Item): number {
  const base = 50;
  const rarityMult = item.rarity === 'bronze' ? 1 : item.rarity === 'silver' ? 2 : item.rarity === 'gold' ? 4 : 10;
  return Math.floor(base * rarityMult * (1 + item.level * 0.5));
}
