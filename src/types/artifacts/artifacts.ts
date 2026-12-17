import { eldraziEmergenceEffect } from '../effects/shared/EldraziEmergenceEffect';
import { AdaptiveOmnitool } from "./AdaptiveOmnitool";
import type { Artifact } from "./Artifact";
import { BarrinsCodex } from './BarrinsCodex';
import { Blackblade } from './Blackblade';
import { BloodstoneCameo } from './BloodstoneCameo';
import { BraidwoodCup } from './BraidwoodCup';
import { CharcoalDiamond } from './CharcoalDiamond';
import { ChromaticStar } from './ChromaticStar';
import { CursedTotem } from './CursedTotem';
import { DreamstoneHedron } from './DreamstoneHedron';
import { FireDiamond } from './FireDiamond';
import { ForsakenMonument } from './ForsakenMonument';
import { GildedLotus } from './GildedLotus';
import { GoblinFirebomb } from './GoblinFirebomb';
import { HerosHeirloom } from "./HerosHeirloom";
import { IdolOfFalseGods } from './IdolOfFalseGods';
import { IdolOfOblivion } from './IdolOfOblivion';
import { JoustingLance } from "./JoustingLance";
import { LotusBlossom } from './LotusBlossom';
import { MarbleDiamond } from './MarbleDiamond';
import { MemoryJar } from './MemoryJar';
import { MossDiamond } from './MossDiamond';
import { PowerstoneShard } from './PowerstoneShard';
import { ProfaneMemento } from './ProfaneMemento';
import { ShieldOfTheRealm } from "./ShieldOfTheRealm";
import { SkyDiamond } from './SkyDiamond';
import { SolRing } from './SolRing';
import { SparringConstruct } from "./SparringConstruct";
import { Spellbook } from './Spellbook';
import { SqueesToy } from './SqueesToy';
import { StaffOfTitania } from './StaffOfTitania';
import { StuffyDoll } from './StuffyDoll';
import { TheManaRig } from './TheManaRig';
import { TheMightstoneAndWeakstone } from './TheMightstoneAndWeakstone';
import { TheReaverCleaver } from './TheReaverCleaver';
import { ThranDynamo } from './ThranDynamo';
import { UrzasBlueprints } from './UrzasBlueprints';
import { UrzasSylex } from './UrzasSylex';
import { WoodenSphere } from './WoodenSphere';
import { WornPowerstone } from './WornPowerstone';
import { ZuranOrb } from './ZuranOrb';

export const artifacts: typeof Artifact[] = [
  Spellbook,
  AdaptiveOmnitool,
  PowerstoneShard,
  MarbleDiamond,
  SkyDiamond,
  CharcoalDiamond,
  FireDiamond,
  MossDiamond,
  SolRing,
  ThranDynamo,
  WornPowerstone,
  GildedLotus,
  UrzasSylex,
  TheMightstoneAndWeakstone,
  GoblinFirebomb,
  ChromaticStar,
  ShieldOfTheRealm,
  HerosHeirloom,
  SparringConstruct,
  JoustingLance,
  LotusBlossom,
  BarrinsCodex,
  UrzasBlueprints,
  MemoryJar,
  ProfaneMemento,
  StuffyDoll,
  CursedTotem,
  Blackblade,
  BloodstoneCameo,
  TheReaverCleaver,
  SqueesToy,
  TheManaRig,
  BraidwoodCup,
  WoodenSphere,
  ZuranOrb,
  StaffOfTitania,
  IdolOfFalseGods,
  IdolOfOblivion,
  DreamstoneHedron,
  ForsakenMonument,
];

export function buildArtifact(artifact: string | Artifact): Artifact {
  if (typeof artifact !== 'string') {
    artifact = artifact.name;
  }
  for (const builder of artifacts) {
    const a: Artifact = new builder();
    if (a.name === artifact) {
      return a;
    }
  }
  throw `Artifact not found: ${artifact}`
}
