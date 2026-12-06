import { AdamantWill } from './AdamantWill';
import { AncestralRecall } from './AncestralRecall';
import { BlessedLight } from './BlessedLight';
import { DarkRitual } from './DarkRitual';
import { Decimate } from './Decimate';
import { GiantGrowth } from './GiantGrowth';
import { GoForTheThroat } from './GoForTheThroat';
import { HealingSalve } from './HealingSalve';
import { LightningBolt } from './LightningBolt';
import { NaturesLore } from './NaturesLore';
import { PrismaticEnding } from './PrismaticEnding';
import { RazeToTheGround } from './RazeToTheGround';
import type { Spell } from './Spell';
import { SplittingThePowerstone } from './SplittingThePowerstone';
import { TeferisProtection } from './TeferisProtection';
import { TimeStretch } from './TimeStretch';
import { TouchTheSpiritRealm } from './TouchTheSpiritRealm';

export const spells: typeof Spell[] = [
  LightningBolt,
  AncestralRecall,
  HealingSalve,
  DarkRitual,
  GiantGrowth,
  NaturesLore,
  TeferisProtection,
  Decimate,
  TimeStretch,
  GoForTheThroat,
  RazeToTheGround,
  SplittingThePowerstone,
  AdamantWill,
  PrismaticEnding,
  BlessedLight,
  TouchTheSpiritRealm,
];

export function buildSpell(spell: string | Spell): Spell {
  if (typeof spell !== 'string') {
    spell = spell.name;
  }
  for (const builder of spells) {
    const c: Spell = new builder();
    if (c.name === spell) {
      return c;
    }
  }
  throw `Spell not found: ${spell}`
}