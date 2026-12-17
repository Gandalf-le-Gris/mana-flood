import { ArcaneFlight } from './ArcaneFlight';
import { AwakeningZone } from './AwakeningZone';
import { BlanchwoodArmor } from './BlanchwoodArmor';
import { CausticTar } from './CausticTar';
import { Confiscate } from './Confiscate';
import { DemonicLore } from './DemonicLore';
import { DemonicVigor } from './DemonicVigor';
import { DivineSacrament } from "./DivineSacrament";
import { Dub } from "./Dub";
import { EchoesOfEternity } from './EchoesOfEternity';
import type { Enchantment } from "./Enchantment";
import { EnchantresssPresence } from './EnchantresssPresence';
import { FertileGround } from './FertileGround';
import { FromBeyond } from './FromBeyond';
import { GhituFirebreathing } from './GhituFirebreathing';
import { GlasswingGrace } from "./GlasswingGrace";
import { GoblinOriflamme } from './GoblinOriflamme';
import { Hammerhand } from './Hammerhand';
import { KozileksUnsealing } from './KozileksUnsealing';
import { ManaCannons } from './ManaCannons';
import { MirarisWake } from "./MirarisWake";
import { OneWithTheMultiverse } from './OneWithTheMultiverse';
import { OnSerrasWings } from "./OnSerrasWings";
import { Opposition } from './Opposition';
import { Overgrowth } from './Overgrowth';
import { Pacifism } from './Pacifism';
import { ParallelLives } from './ParallelLives';
import { Regeneration } from './Regeneration';
import { SeismicAssault } from './SeismicAssault';
import { SneakAttack } from './SneakAttack';
import { StrongholdArena } from './StrongholdArena';
import { TectonicInstability } from './TectonicInstability';
import { TeferisTutelage } from './TeferisTutelage';
import { Telepathy } from './Telepathy';

export const enchantments: typeof Enchantment[] = [
  MirarisWake,
  Pacifism,
  TeferisTutelage,
  FertileGround,
  ParallelLives,
  SneakAttack,
  SeismicAssault,
  TectonicInstability,
  OneWithTheMultiverse,
  DivineSacrament,
  Dub,
  OnSerrasWings,
  GlasswingGrace,
  ArcaneFlight,
  Telepathy,
  Confiscate,
  Opposition,
  CausticTar,
  StrongholdArena,
  DemonicVigor,
  DemonicLore,
  Hammerhand,
  GhituFirebreathing,
  ManaCannons,
  GoblinOriflamme,
  Regeneration,
  BlanchwoodArmor,
  EnchantresssPresence,
  Overgrowth,
  AwakeningZone,
  FromBeyond,
  KozileksUnsealing,
  EchoesOfEternity,
];

export function buildEnchantment(enchantment: string | Enchantment): Enchantment {
  if (typeof enchantment !== 'string') {
    enchantment = enchantment.name;
  }
  for (const builder of enchantments) {
    const e: Enchantment = new builder();
    if (e.name === enchantment) {
      return e;
    }
  }
  throw `Enchantment not found: ${enchantment}`
}
