import type { Color } from '../Color';
import { Rarity } from '../creatures/Creature';
import { thinkTwiceEffects } from '../effects/activated/ThinkTwiceEffect';
import { Spell } from './Spell';

export class ThinkTwice extends Spell {
  name = 'think-twice';
  colors = ['U'] as Color[];
  pool = {
  'tolaria': Rarity.COMMON,
  };
  activatedAbility = thinkTwiceEffects.thinkTwice;
}

export class ThinkTwiceToken extends Spell {
  name = 'think-twice-token';
  colors = ['U'] as Color[];
  activatedAbility = thinkTwiceEffects.idea;
  token = true;
}
