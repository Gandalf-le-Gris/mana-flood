import { AcademyJourneymage } from './AcademyJourneymage';
import { AnointedChorister } from './AnointedChorister';
import { Auramancer } from './Auramancer';
import { BenalishHonorGuard } from './BenalishHonorGuard';
import { BenalishMarshal } from './BenalishMarshal';
import { CabalEvangel } from './CabalEvangel';
import { CabalPaladin } from './CabalPaladin';
import { CityscapeLeveler } from './CityscapeLeveler';
import { CombatThresher } from './CombatThresher';
import type { Creature } from "./Creature";
import { DanithaCapashen } from './DanithaCapashen';
import { Feldon } from './Feldon';
import { ForgefireAutomaton } from './ForgefireAutomaton';
import { GrizzlyBears } from './GrizzlyBears';
import { GuardianOfNewBenalia } from './GuardianOfNewBenalia';
import { HeavyweightDemolisher } from './HeavyweightDemolisher';
import { Juggernaut } from './Juggernaut';
import { Karnstruct } from './Karnstruct';
import { KnightOfNewBenalia } from './KnightOfNewBenalia';
import { LlanowarElves } from "./LlanowarElves";
import { Loran } from './Loran';
import { LyraDawnbringer } from './LyraDawnbringer';
import { Mishra } from './Mishra';
import { PerennialBehemoth } from './PerennialBehemoth';
import { ProdigalSorcerer } from './ProdigalSorcerer';
import { SanctumPrelate } from './SanctumPrelate';
import { Serra } from './Serra';
import { SerraAngel } from './SerraAngel';
import { SkirkProspector } from "./SkirkProspector";
import { Soldier } from './Soldier';
import { SpotterThopter } from './SpotterThopter';
import { Titania } from './Titania';
import { Tormod } from './Tormod';
import { TorstenVonUrsus } from './TorstenVonUrsus';
import { UniversalAutomaton } from './UniversalAutomaton';
import { Urza } from './Urza';
import { Venser } from './Venser';
import { ViashinoPyromancer } from './ViashinoPyromancer';
import { VoltaicServant } from './VoltaicServant';

export const creatures: typeof Creature[] = [
  LlanowarElves,
  SkirkProspector,
  KnightOfNewBenalia,
  AcademyJourneymage,
  CabalEvangel,
  Urza,
  Karnstruct,
  CityscapeLeveler,
  Auramancer,
  ProdigalSorcerer,
  CabalPaladin,
  ViashinoPyromancer,
  GrizzlyBears,
  VoltaicServant,
  Juggernaut,
  CombatThresher,
  SpotterThopter,
  ForgefireAutomaton,
  HeavyweightDemolisher,
  PerennialBehemoth,
  UniversalAutomaton,
  Loran,
  Venser,
  Tormod,
  Feldon,
  Titania,
  Mishra,
  BenalishHonorGuard,
  AnointedChorister,
  BenalishMarshal,
  GuardianOfNewBenalia,
  SanctumPrelate,
  LyraDawnbringer,
  DanithaCapashen,
  Serra,
  SerraAngel,
  TorstenVonUrsus,
  Soldier,
];

export function buildCreature(creature: string | Creature): Creature {
  if (typeof creature !== 'string') {
    creature = creature.name;
  }
  for (const builder of creatures) {
    const c: Creature = new builder();
    if (c.name === creature) {
      return c;
    }
  }
  throw `Creature not found: ${creature}`
}
