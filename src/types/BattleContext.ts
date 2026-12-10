import type { ExtendedColor } from './Color';
import type { Rarity } from './creatures/Creature';
import type { Game } from './Game';

export type HealAmount = number | `${number}%`;

export interface BattleContext {
  readonly game: Game;

  healTeam(amount: number): Promise<void>;
  damageTeam(amount: number): Promise<void>;

  damageEnemy(damage: number, color?: ExtendedColor, targetIndex?: number): Promise<void>;
  damageAllEnemies(damage: number, color?: ExtendedColor): Promise<void>;
  healEnemy(amount: HealAmount, targetIndex?: number): Promise<void>;
  healAllEnemies(amount: HealAmount): Promise<void>;

  convertOrbs(count: number, toColor: ExtendedColor, fromColor?: ExtendedColor): Promise<boolean>;
  destroyOrbs(count: number, avoidColor?: ExtendedColor, targetColor?: ExtendedColor): Promise<boolean>;
  shuffleBoard(): Promise<boolean>;

  rechargeCreature(index: number, turns: number): Promise<void>;
  rechargeArtifact(index: number, turns: number): Promise<void>;
  delayEnemy(turns: number, targetIndex?: number): Promise<void>;
  delayAllEnemies(turns: number): Promise<void>;
  executeEnemy(maxRarity?: Rarity, targetIndex?: number): Promise<void>;
  executeAllEnemies(maxRarity?: Rarity): Promise<void>;

  canAct(): boolean;
  setBusy(busy: boolean): void;
}
