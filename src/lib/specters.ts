export interface SpecterDef {
  id: number;
  name: string;
  star: string;
  surplice: string;
  passiveType: 'damage' | 'hp' | 'xp' | 'obolos' | 'loot_chance' | 'potion_effect';
  passiveBaseValue: number; // 0.05 = 5%
  passiveDesc: string;
}

const STARS = ['Cielo', 'Tierra'];
const TYPES = ['Feroz', 'Oscura', 'Veloz', 'Oculta', 'Mortal', 'Valiente', 'Sabia', 'Cruel', 'Mística', 'Brutal', 'Espectral', 'Sangrienta', 'Vengadora', 'Letal', 'Siniestra', 'Aplastante', 'Salvaje', 'Temible', 'Clemencia', 'Llorosa', 'Rápida', 'Sigilosa'];
const SURPLICES = ['Wyvern', 'Garuda', 'Grifo', 'Minotauro', 'Aqueronte', 'Balrog', 'Basilisco', 'Gólem', 'Dullahan', 'Esfinge', 'Licaón', 'Rana', 'Gargola', 'Elfo', 'Vampiro', 'Momia', 'Cíclope', 'Mandrágora', 'Esqueleto', 'Alraune', 'Nigromante', 'Súcubo', 'Pesadilla', 'Escorpión', 'Araña', 'Murciélago', 'Lobo Dire', 'Sombra', 'Demonio', 'Diablo', 'Ifrit', 'Kraken'];

const PASSIVE_TYPES = ['damage', 'hp', 'xp', 'obolos', 'loot_chance', 'potion_effect'] as const;

export const SPECTERS: SpecterDef[] = Array.from({ length: 108 }).map((_, i) => {
  const starType = i < 36 ? STARS[0] : STARS[1]; // 36 Heavenly, 72 Earthly
  const typeWord = TYPES[i % TYPES.length];
  const star = `Estrella del ${starType} ${typeWord}`;
  
  const surplice = SURPLICES[i % SURPLICES.length] + (i >= SURPLICES.length ? ` ${Math.floor(i/SURPLICES.length) + 1}` : '');
  
  const passiveType = PASSIVE_TYPES[i % PASSIVE_TYPES.length];
  
  let passiveBaseValue = 0;
  let passiveDesc = '';
  
  switch(passiveType) {
    case 'damage':
      passiveBaseValue = 0.05; // 5% base
      passiveDesc = 'Aumenta el Daño Base en un';
      break;
    case 'hp':
      passiveBaseValue = 0.05; // 5% base
      passiveDesc = 'Aumenta la Vida Máxima en un';
      break;
    case 'xp':
      passiveBaseValue = 0.05; // 5% base
      passiveDesc = 'Aumenta la Experiencia obtenida en un';
      break;
    case 'obolos':
      passiveBaseValue = 0.05; // 5% base
      passiveDesc = 'Aumenta los Óbolos obtenidos en un';
      break;
    case 'loot_chance':
      passiveBaseValue = 0.02; // 2% base
      passiveDesc = 'Aumenta la probabilidad de Botín en un';
      break;
    case 'potion_effect':
      passiveBaseValue = 0.10; // 10% base
      passiveDesc = 'Aumenta la curación de las pociones en un';
      break;
  }
  
  // Heavenly stars get slightly better base values
  if (i < 36) passiveBaseValue *= 1.5;

  return {
    id: i + 1,
    name: `Espectro ${surplice}`,
    star,
    surplice,
    passiveType,
    passiveBaseValue,
    passiveDesc
  };
});
