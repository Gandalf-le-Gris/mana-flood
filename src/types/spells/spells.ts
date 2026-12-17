import { AdamantWill } from './AdamantWill';
import { AllIsDust } from './AllIsDust';
import { AncestralRecall } from './AncestralRecall';
import { AwakenTheWoods } from './AwakenTheWoods';
import { BlessedLight } from './BlessedLight';
import { CabalRitual } from './CabalRitual';
import { CalamityOfTheTitans } from './CalamityOfTheTitans';
import { CropRotation } from './CropRotation';
import { DarkBargain } from './DarkBargain';
import { DarkRitual } from './DarkRitual';
import { Decimate } from './Decimate';
import { DesecrateReality } from './DesecrateReality';
import { ElvishFury } from './ElvishFury';
import { FerventStrike } from './FerventStrike';
import { FranticSearch } from './FranticSearch';
import { GiantGrowth } from './GiantGrowth';
import { GoForTheThroat } from './GoForTheThroat';
import { HealingSalve } from './HealingSalve';
import { ImmolatingGyre } from './ImmolatingGyre';
import { JointExploration } from './JointExploration';
import { KozileksCommand } from './KozileksCommand';
import { LightningBolt } from './LightningBolt';
import { Miscast } from './Miscast';
import { NaturesLore } from './NaturesLore';
import { PrismaticEnding } from './PrismaticEnding';
import { RazeToTheGround } from './RazeToTheGround';
import { SeismicShift } from './SeismicShift';
import { ShivanFire } from './ShivanFire';
import type { Spell } from './Spell';
import { SplittingThePowerstone } from './SplittingThePowerstone';
import { StrokeOfGenius } from './StrokeOfGenius';
import { TeferisProtection } from './TeferisProtection';
import { ThinkTwice, ThinkTwiceToken } from './ThinkTwice';
import { TimeStretch } from './TimeStretch';
import { TouchTheSpiritRealm } from './TouchTheSpiritRealm';
import { TributeToUrborg } from './TributeToUrborg';
import { TrompTheDomains } from './TrompTheDomains';
import { UrborgRepossession } from './UrborgRepossession';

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
  ThinkTwice,
  ThinkTwiceToken,
  JointExploration,
  FranticSearch,
  StrokeOfGenius,
  Miscast,
  TributeToUrborg,
  UrborgRepossession,
  DarkBargain,
  CabalRitual,
  FerventStrike,
  ShivanFire,
  SeismicShift,
  ImmolatingGyre,
  TrompTheDomains,
  CropRotation,
  ElvishFury,
  AwakenTheWoods,
  KozileksCommand,
  CalamityOfTheTitans,
  AllIsDust,
  DesecrateReality,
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