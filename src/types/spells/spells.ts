import { AncestralRecall } from './AncestralRecall';
import { DarkRitual } from './DarkRitual';
import { Decimate } from './Decimate';
import { GiantGrowth } from './GiantGrowth';
import { HealingSalve } from './HealingSalve';
import { LightningBolt } from './LightningBolt';
import { NaturesLore } from './NaturesLore';
import type { Spell } from './Spell';
import { TeferisProtection } from './TeferisProtection';
import { TimeStretch } from './TimeStretch';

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