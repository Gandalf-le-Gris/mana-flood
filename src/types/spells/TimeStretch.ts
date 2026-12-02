import type { Color } from '../Color';
import { Rarity } from '../creatures/Creature';
import { extraTurnEffects } from '../effects/activated/ExtraTurnsEffects';
import { Spell } from './Spell';

export class TimeStretch extends Spell {
  name = 'time-stretch';
  colors = ['U'] as Color[];
  pool = {
    'dominaria': Rarity.BOSS,
    'tolaria': Rarity.BOSS,
  };
  activatedAbility = extraTurnEffects.timeWarp;
}
