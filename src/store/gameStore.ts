import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Item, SpecterClass, ItemType, getUpgradeCost } from '../lib/rpg';
import { SPECTERS, SpecterDef } from '../lib/specters';
import { PRIMORDIALS } from '../lib/primordials';
import { SKILL_NODES_CONFIG } from '../lib/skillNodes';

export interface Pet {
  id: string;
  name: string;
  passiveType: 'obolos' | 'damage' | 'healing';
  power: number;
}

interface PlayerState {
  hasStarted: boolean; // For initial specter selection
  playerName: string;
  currentSpecterId: number;
  unlockedSpecters: number[]; // Gacha tracking
  specterLevel: number;
  stellarDust: number;
  defeatedPrimordials: string[]; 
  
  // New Progression
  titles: string[];
  equippedTitle: string | null;
  pets: Pet[];
  equippedPet: Pet | null;
  prestigeLevel: number;
  skillNodesUnlocked: string[];
  inventoryCapacity: number;
  expeditions: any[];
  bestiary: string[];
  quests: { title: string, desc: string, completed: boolean }[];
  lastQuestReset: number;
  areDailyQuestsCompleted: boolean;

  level: number;
  xp: number;
  maxHp: number;
  currentHp: number;
  obolos: number;
  memoryFragments: number;
  combo: number;
  maxCombo: number;
  triviasWon: number;
  campaignProgress: number;
  
  inventory: Item[];
  equipped: {
    weapon: Item | null;
    head: Item | null;
    chest: Item | null;
    legs: Item | null;
    ring: Item | null;
    amulet: Item | null;
  };
  specterClass: SpecterClass;
  potions: number;

  // Actions
  setHasStarted: () => void;
  unlockSpecter: (id: number) => void;
  equipTitle: (title: string) => void;
  unlockTitle: (title: string) => void;
  equipPet: (pet: Pet) => void;
  unlockPet: (pet: Pet) => void;
  prestige: () => void;
  unlockSkillNode: (nodeId: string, cost: number) => void;
  expandInventory: () => void;
  startExpedition: (location: string) => void;
  completeQuest: (index: number) => void;

  markDailyQuestCompleted: () => void;
  checkAndResetQuests: () => void;
  
  setPlayerName: (name: string) => void;
  setSpecter: (id: number) => void;
  upgradeSpecter: () => void;
  addStellarDust: (amount: number) => void;
  addDefeatedPrimordial: (id: string, loot: Item) => void;

  gainXp: (amount: number) => void;
  takeDamage: (amount: number) => void;
  heal: (amount: number) => void;
  addObolos: (amount: number) => void;
  addMemoryFragments: (amount: number) => void;
  incrementCombo: () => void;
  resetCombo: () => void;
  resetHp: () => void;
  incrementTriviasWon: () => void;
  advanceCampaign: () => void;
  
  addLoot: (item: Item) => void;
  equipItem: (item: Item) => void;
  unequipItem: (type: ItemType) => void;
  sellItem: (id: string) => void;
  upgradeItem: (id: string) => void;
  setSpecterClass: (c: SpecterClass) => void;
  buyPotion: () => void;
  usePotion: () => void;

  _getGlobalModifiers: () => { damage: number, hp: number, xp: number, discount: number, lootChance: number, enemyHpDown: number, potionMod: number, obolos: number };
}

export const usePlayerStore = create<PlayerState>()(
  persist(
    (set, get) => ({
      hasStarted: false,
      playerName: 'Alma Perdida',
      // Existing
      currentSpecterId: 1, 
      unlockedSpecters: [1, 2, 3], // Starters
      specterLevel: 1,
      stellarDust: 0,
      defeatedPrimordials: [],
      
      // New features state
      titles: [],
      equippedTitle: null,
      pets: [],
      equippedPet: null,
      prestigeLevel: 0,
      soulIndex: 1.0,
      bestiary: [], // List of defeated enemy IDs
      essencePieces: {}, // Map<string, number>
      quests: [],
      confused: false,
      achievements: [],
      skillNodesUnlocked: [],
      inventoryCapacity: 30,
      elementalAffinity: 'none',
      triviasFailedHistory: [],
      campaignCheckpoints: {},
      expeditions: [],
      areDailyQuestsCompleted: false,
      lastQuestReset: 0,

      level: 1,
      xp: 0,
      maxHp: 100,
      currentHp: 100,
      obolos: 0,
      memoryFragments: 5,
      combo: 0,
      maxCombo: 0,
      triviasWon: 0,
      campaignProgress: 1,
      
      inventory: [],
      equipped: { weapon: null, head: null, chest: null, legs: null, ring: null, amulet: null },
      specterClass: 'none',
      potions: 3,

      // New actions
      setHasStarted: () => set({ hasStarted: true }),
      unlockSpecter: (id) => set((state) => ({ unlockedSpecters: [...new Set([...(state.unlockedSpecters || []), id])] })),
      equipTitle: (t) => set({ equippedTitle: t }),
      unlockTitle: (t) => set((state) => ({ titles: [...new Set([...(state.titles || []), t])] })),
      equipPet: (p) => set({ equippedPet: p }),
      unlockPet: (p) => set((state) => ({ pets: [...(state.pets || []), p] })),
      expandInventory: () => set((state) => ({ inventoryCapacity: (state.inventoryCapacity || 30) + 10 })),
      startExpedition: (location: string) => set((state) => ({ expeditions: [...(state.expeditions || []), { location, startTime: Date.now() }] })),
      completeQuest: (index: number) => set((state) => {
          const newQuests = [...(state.quests || [])];
          if(newQuests[index]) {
            newQuests[index] = { ...newQuests[index], completed: true };
          }
          return { quests: newQuests };
      }),
      markDailyQuestCompleted: () => set({ areDailyQuestsCompleted: true }),
      checkAndResetQuests: () => set((state) => {
          const now = Date.now();
          const oneDay = 24 * 60 * 60 * 1000;
          if (now - state.lastQuestReset > oneDay) {
              return {
                  lastQuestReset: now,
                  quests: [
                      { title: "Sangre de los Caídos", desc: "Derrota a 10 espectros.", completed: false },
                      { title: "Conocimiento Absoluto", desc: "Consigue 5 trivias perfectas (menos de 3s).", completed: false },
                      { title: "Tributo a Caronte", desc: "Gana 150 Óbolos.", completed: false }
                  ]
              };
          }
          return state;
      }),
      unlockSkillNode: (id, cost) => set((state) => {
        if (state.stellarDust >= cost && !state.skillNodesUnlocked.includes(id)) {
          return { stellarDust: state.stellarDust - cost, skillNodesUnlocked: [...state.skillNodesUnlocked, id] };
        }
        return state;
      }),
      prestige: () => set((state) => ({
         prestigeLevel: state.prestigeLevel + 1,
         level: 1,
         xp: 0,
         inventory: [],
         equipped: { weapon: null, head: null, chest: null, legs: null, ring: null, amulet: null },
         maxHp: 100,
         currentHp: 100,
      })),

      // Helpers internally to calculate global modifiers
      _getGlobalModifiers: () => {
        const state = get();
        const mods = { damage: 0, hp: 0, xp: 0, discount: 0, lootChance: 0, enemyHpDown: 0, potionMod: 0, obolos: 0 };
        
        // Primordial Global Effects
        state.defeatedPrimordials.forEach(pid => {
          const p = PRIMORDIALS.find(x => x.id === pid);
          if (p?.globalEffect) {
            if (p.globalEffect.type === 'global_damage') mods.damage += p.globalEffect.value;
            if (p.globalEffect.type === 'global_hp') mods.hp += p.globalEffect.value;
            if (p.globalEffect.type === 'global_xp') mods.xp += p.globalEffect.value;
            if (p.globalEffect.type === 'global_vendor_discount') mods.discount += p.globalEffect.value;
            if (p.globalEffect.type === 'global_loot_rarity') mods.lootChance += p.globalEffect.value;
            if (p.globalEffect.type === 'global_enemy_hp_down') mods.enemyHpDown += p.globalEffect.value;
          }
        });

        // Specter Passive Effect (Scales with specterLevel)
        const specter = SPECTERS.find(s => s.id === state.currentSpecterId);
        if (specter) {
          const val = specter.passiveBaseValue + ((state.specterLevel - 1) * 0.01); // 1% extra per level
          if (specter.passiveType === 'damage') mods.damage += val;
          if (specter.passiveType === 'hp') mods.hp += val;
          if (specter.passiveType === 'xp') mods.xp += val;
          if (specter.passiveType === 'obolos') mods.obolos += val;
          if (specter.passiveType === 'loot_chance') mods.lootChance += val;
          if (specter.passiveType === 'potion_effect') mods.potionMod += val;
        }

        // Skill Tree Passives
        state.skillNodesUnlocked.forEach(nodeId => {
          const node = SKILL_NODES_CONFIG.find(n => n.id === nodeId);
          if (node?.type === 'doubleEdged') {
            if (node.buff?.stat === 'damage') mods.damage += node.buff.value;
            if (node.debuff?.stat === 'hp') mods.hp -= node.debuff.value;
          }
          
          if (nodeId === 'zeus_1') mods.xp += 0.10;
          if (nodeId === 'poseidon_1') mods.lootChance += 0.15;
          if (nodeId === 'poseidon_2') mods.hp += 0.20;
          if (nodeId === 'ares_1') mods.damage += 0.15;
        });

        return mods;
      },
      
      setPlayerName: (name) => set({ playerName: name }),
      setSpecter: (id) => set((state) => {
        const newHp = state.maxHp; 
        return { currentSpecterId: id, maxHp: newHp, currentHp: state.currentHp > newHp ? newHp : state.currentHp }; // Simplified for safety
      }),
      upgradeSpecter: () => set((state) => {
        const cost = 10 * state.specterLevel;
        if (state.stellarDust >= cost) {
          return { stellarDust: state.stellarDust - cost, specterLevel: state.specterLevel + 1 };
        }
        return state;
      }),
      addStellarDust: (amount) => set((state) => ({ stellarDust: state.stellarDust + amount })),
      
      addDefeatedPrimordial: (id, loot) => set((state) => {
        const isNew = !state.defeatedPrimordials.includes(id);
        const inv = [...state.inventory, loot];
        return {
          inventory: inv,
          defeatedPrimordials: isNew ? [...state.defeatedPrimordials, id] : state.defeatedPrimordials
        };
      }),

      gainXp: (amount) => {
        const state = get();
        const mods = state._getGlobalModifiers();
        
        let multiplier = 1 + mods.xp;
        if (state.specterClass === 'wisdom') multiplier += 0.2;
        
        const actualAmount = Math.floor(amount * multiplier);
        const newXp = state.xp + actualAmount;
        const xpNeeded = state.level * 100;
        
        if (newXp >= xpNeeded) {
          const hpBonus = 20 * (1 + mods.hp);
          const newMaxHp = Math.floor(state.maxHp + hpBonus);
          set({ 
            level: state.level + 1, 
            xp: newXp - xpNeeded,
            maxHp: newMaxHp,
            currentHp: newMaxHp
          });
        } else {
          set({ xp: newXp });
        }
      },
      
      takeDamage: (amount) => set((state) => ({
        currentHp: Math.max(0, state.currentHp - amount)
      })),
      
      heal: (amount) => set((state) => ({
        currentHp: Math.min(state.maxHp, state.currentHp + amount)
      })),
      
      addObolos: (amount) => {
        const state = get();
        // Calculate amulet/ring obolos bonus? For now let's just use amulet if it's there
        const amuletBonus = state.equipped.amulet ? (state.equipped.amulet.statBonus / 100) : 0;
        const ringBonus = state.equipped.ring ? (state.equipped.ring.statBonus / 100) : 0;
        const mods = state._getGlobalModifiers();
        const actualAmount = Math.floor(amount * (1 + (amuletBonus + ringBonus)/2 + mods.obolos));
        set({ obolos: state.obolos + actualAmount });
      },

      addMemoryFragments: (amount) => set((state) => ({
        memoryFragments: Math.max(0, state.memoryFragments + amount)
      })),
      
      incrementCombo: () => set((state) => {
        const newCombo = state.combo + 1;
        return {
          combo: newCombo,
          maxCombo: Math.max(state.maxCombo, newCombo)
        };
      }),
      
      resetCombo: () => set({ combo: 0 }),
      resetHp: () => set((state) => ({ currentHp: state.maxHp })),
      incrementTriviasWon: () => set((state) => {
        const newTotal = state.triviasWon + 1;
        const newTitles = [...state.titles];
        if (newTotal === 10 && !newTitles.includes('Mente Despierta')) newTitles.push('Mente Despierta');
        if (newTotal === 100 && !newTitles.includes('Mente Abisal')) newTitles.push('Mente Abisal');
        if (newTotal === 500 && !newTitles.includes('Oráculo Universal')) newTitles.push('Oráculo Universal');
        return { triviasWon: newTotal, titles: newTitles };
      }),
      advanceCampaign: () => set((state) => ({ campaignProgress: state.campaignProgress + 1 })),
      
      addLoot: (item) => set((state) => ({
        inventory: [...state.inventory, item]
      })),

      equipItem: (item) => set((state) => {
        const newEquipped = { ...state.equipped, [item.type]: item };
        
        // Recalculate maxHp
        const mods = state._getGlobalModifiers();
        const hpBonusMods = 20 * (1 + mods.hp) * state.level;
        const chestHp = newEquipped.chest ? newEquipped.chest.statBonus : 0;
        const headHp = newEquipped.head ? newEquipped.head.statBonus : 0;
        const legsHp = newEquipped.legs ? newEquipped.legs.statBonus : 0;
        
        const newMaxHp = Math.floor(100 + hpBonusMods + chestHp + headHp + legsHp);

        return { equipped: newEquipped, maxHp: newMaxHp, currentHp: Math.min(state.currentHp, newMaxHp) };
      }),

      unequipItem: (type) => set((state) => {
        const newEquipped = { ...state.equipped, [type]: null };

        // Recalculate maxHp
        const mods = state._getGlobalModifiers();
        const hpBonusMods = 20 * (1 + mods.hp) * state.level;
        const chestHp = newEquipped.chest ? newEquipped.chest.statBonus : 0;
        const headHp = newEquipped.head ? newEquipped.head.statBonus : 0;
        const legsHp = newEquipped.legs ? newEquipped.legs.statBonus : 0;
        
        const newMaxHp = Math.floor(100 + hpBonusMods + chestHp + headHp + legsHp);

        return { equipped: newEquipped, maxHp: newMaxHp, currentHp: Math.min(state.currentHp, newMaxHp) };
      }),

      sellItem: (id) => set((state) => {
        const item = state.inventory.find(i => i.id === id);
        if (!item) return state;
        const value = item.rarity === 'bronze' ? 10 : item.rarity === 'silver' ? 50 : item.rarity === 'gold' ? 200 : 1000;
        return {
          inventory: state.inventory.filter(i => i.id !== id),
          obolos: state.obolos + value
        };
      }),

      upgradeItem: (id) => {
        const state = get();
        const itemIndex = state.inventory.findIndex(i => i.id === id);
        if (itemIndex === -1) return;
        
        const item = state.inventory[itemIndex];
        const baseCost = getUpgradeCost(item);
        const discount = state._getGlobalModifiers().discount;
        const cost = Math.floor(baseCost * (1 - discount));
        
        if (state.obolos < cost) return;

        const upgradedItem = {
          ...item,
          level: item.level + 1,
          statBonus: Math.floor(item.statBonus * 1.15)
        };

        const newInventory = [...state.inventory];
        newInventory[itemIndex] = upgradedItem;

        const newEquipped = { ...state.equipped };
        if (state.equipped[item.type]?.id === id) {
          newEquipped[item.type] = upgradedItem;
        }

        set({
          inventory: newInventory,
          equipped: newEquipped,
          obolos: state.obolos - cost
        });
      },

      setSpecterClass: (c) => set({ specterClass: c }),

      buyPotion: () => {
        const state = get();
        const cost = Math.floor(50 * (1 - state._getGlobalModifiers().discount));
        if (state.obolos >= cost) {
          set({ obolos: state.obolos - cost, potions: state.potions + 1 });
        }
      },

      usePotion: () => {
         const state = get();
         if (state.potions > 0 && state.currentHp < state.maxHp) {
            const mods = state._getGlobalModifiers();
            const healAmount = Math.floor(50 * (1 + mods.potionMod));
            set({
              potions: state.potions - 1,
              currentHp: Math.min(state.maxHp, state.currentHp + healAmount)
            });
         }
      }
    }),
    {
      name: 'hades-108-storage', // Key for localStorage
      storage: createJSONStorage(() => localStorage),
    }
  )
);
