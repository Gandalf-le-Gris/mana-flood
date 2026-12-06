import { DivineSacrament } from "./DivineSacrament";
import { Dub } from "./Dub";
import type { Enchantment } from "./Enchantment";
import { FertileGround } from './FertileGround';
import { GlasswingGrace } from "./GlasswingGrace";
import { MirarisWake } from "./MirarisWake";
import { OneWithTheMultiverse } from './OneWithTheMultiverse';
import { OnSerrasWings } from "./OnSerrasWings";
import { Pacifism } from './Pacifism';
import { ParallelLives } from './ParallelLives';
import { SeismicAssault } from './SeismicAssault';
import { SneakAttack } from './SneakAttack';
import { TectonicInstability } from './TectonicInstability';
import { TeferisTutelage } from './TeferisTutelage';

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
