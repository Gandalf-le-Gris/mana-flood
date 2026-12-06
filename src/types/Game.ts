import { baseCreatures, basePlanes } from '@/stores/unlocksStore';
import type { Orb } from './Orb';

export interface ShopContent {
  creature?: string,
  artifact?: string,
  enchantment?: string,
  spell?: string,
  rerolls?: boolean,
}

export class Game {
  uuid: string = crypto.randomUUID();
  lastUpdated: number = Date.now();
  current: boolean = true;

  orbs: Orb[] = [];

  floor: number = 0;
  plane: string = basePlanes[0];
  team: (string | null)[] = baseCreatures;
  cooldowns: number[] = [0, 0, 0, 0, 0];
  artifactCooldowns: number[] = [0, 0, 0, 0, 0];
  artifacts: (string | null)[] = [null, null, null, null, null];
  enchantments: (string | null)[] = [null, null, null, null, null];
  spells: (string | null)[] = [null, null, null];
  currentEnemies: string[] = [];
  shopContent: ShopContent = {};
  rerolls: number = 0;

  killedEnemies: string[] = [];

  hp = 0;
}
