<template>
  <v-icon
    icon="mtg:gem-diamond"
    :color
    :size
    class="outline"
  />
</template>

<script setup lang="ts">
import type { Artifact } from '@/types/artifacts/Artifact';
import { Rarity, type Creature } from '@/types/creatures/Creature';
import type { Enchantment } from '@/types/enchantments/Enchantment';
import type { Spell } from '@/types/spells/Spell';
import { computed, type ComputedRef } from 'vue';

const props = withDefaults(defineProps<{
  card: Creature | Artifact | Enchantment | Spell,
  size?: number,
}>(), {
  size: 36,
});

const rarity: ComputedRef<Rarity> = computed(() =>
  Object.values(props.card.pool).reduce((acc, x) => x > acc ? x : acc, Rarity.BOSS)
);

const icon: ComputedRef<string> = computed(() => {
  if ((props.card as Creature).token) {
    return 'mdi-chess-pawn';
  }
  switch (rarity.value) {
    case Rarity.COMMON:
      return 'mdi-triangle-down';
    case Rarity.UNCOMMON:
      return 'mdi-square';
    case Rarity.RARE:
      return 'mdi-pentagon';
    default:
      return 'mdi-hexagon';
  }
});

const color: ComputedRef<string> = computed(() => {
  if ((props.card as Creature).token) {
    return 'common';
  }
  switch (rarity.value) {
    case Rarity.COMMON:
      return 'rgb(var(--v-theme-common))';
    case Rarity.UNCOMMON:
      return 'rgb(var(--v-theme-uncommon))';
    case Rarity.RARE:
      return 'rgb(var(--v-theme-rare))';
    default:
      return 'rgb(var(--v-theme-boss))';
  }
});
</script>

<style lang="scss" scoped>
.outline {
  filter: drop-shadow(0 0 1px white) drop-shadow(0 0 1px white);
}
</style>
