import { AcademyJourneymage } from './AcademyJourneymage';
import { AcademyLoremaster } from './AcademyLoremaster';
import { AnointedChorister } from './AnointedChorister';
import { Auramancer } from './Auramancer';
import { Barrin } from './Barrin';
import { Belzenlok } from './Belzenlok';
import { BenalishHonorGuard } from './BenalishHonorGuard';
import { BenalishMarshal } from './BenalishMarshal';
import { CabalEvangel } from './CabalEvangel';
import { CabalPaladin } from './CabalPaladin';
import { CityscapeLeveler } from './CityscapeLeveler';
import { CombatThresher } from './CombatThresher';
import type { Creature } from "./Creature";
import { DanithaCapashen } from './DanithaCapashen';
import { Darigaaz } from './Darigaaz';
import { DragonWhelp } from './DragonWhelp';
import { DrudgeSentinel } from './DrudgeSentinel';
import { Ertai } from './Ertai';
import { Feldon } from './Feldon';
import { FirefistAdept } from './FirefistAdept';
import { ForgefireAutomaton } from './ForgefireAutomaton';
import { GhituJourneymage } from './GhituJourneymage';
import { GoblinPicker } from './GoblinPicker';
import { GrizzlyBears } from './GrizzlyBears';
import { GuardianOfNewBenalia } from './GuardianOfNewBenalia';
import { HeavyweightDemolisher } from './HeavyweightDemolisher';
import { Jhoira } from './Jhoira';
import { Juggernaut } from './Juggernaut';
import { Kaervek } from './Kaervek';
import { Karnstruct } from './Karnstruct';
import { KnightOfNewBenalia } from './KnightOfNewBenalia';
import { LlanowarElves } from "./LlanowarElves";
import { Loran } from './Loran';
import { LordWindgrace } from './LordWindgrace';
import { LyraDawnbringer } from './LyraDawnbringer';
import { Mishra } from './Mishra';
import { Muldrotha } from './Muldrotha';
import { PeregrineDrake } from './PeregrineDrake';
import { PerennialBehemoth } from './PerennialBehemoth';
import { ProdigalSorcerer } from './ProdigalSorcerer';
import { PyromanticPilgrim } from './PyromanticPilgrim';
import { SageOfLatNam } from './SageOfLatNam';
import { SanctumPrelate } from './SanctumPrelate';
import { Serra } from './Serra';
import { SerraAngel } from './SerraAngel';
import { ShivanDragon } from './ShivanDragon';
import { SkirkProspector } from "./SkirkProspector";
import { Soldier } from './Soldier';
import { SpotterThopter } from './SpotterThopter';
import { Squee } from './Squee';
import { Teferi } from './Teferi';
import { TeferisProtege } from './TeferisProtege';
import { ThallidSoothsayer } from './ThallidSoothsayer';
import { Titania } from './Titania';
import { TolarianScholar } from './TolarianScholar';
import { Tormod } from './Tormod';
import { TorstenVonUrsus } from './TorstenVonUrsus';
import { Traxos } from './Traxos';
import { UndeadGladiator } from './UndeadGladiator';
import { UniversalAutomaton } from './UniversalAutomaton';
import { UrborgDrake } from './UrborgDrake';
import { Urza } from './Urza';
import { Venser } from './Venser';
import { ViashinoPyromancer } from './ViashinoPyromancer';
import { VoltaicServant } from './VoltaicServant';
import { WindgraceAcolyte } from './WindgraceAcolyte';
import { Yargle } from './Yargle';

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
  TeferisProtege,
  TolarianScholar,
  AcademyLoremaster,
  SageOfLatNam,
  PeregrineDrake,
  Ertai,
  Jhoira,
  Teferi,
  Barrin,
  DrudgeSentinel,
  ThallidSoothsayer,
  UrborgDrake,
  UndeadGladiator,
  WindgraceAcolyte,
  Yargle,
  LordWindgrace,
  Muldrotha,
  Belzenlok,
  Kaervek,
  Traxos,
  PyromanticPilgrim,
  GhituJourneymage,
  GoblinPicker,
  DragonWhelp,
  FirefistAdept,
  ShivanDragon,
  Squee,
  Darigaaz,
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
