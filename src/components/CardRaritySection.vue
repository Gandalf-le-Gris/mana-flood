<template>
  <v-divider
    thickness="3"
    gradient
    opacity=".7"
    class="my-4"
  />
  <div class="d-flex align-center">
    <v-spacer />
    <card-rarity-icon :card />
    <h2 class="my-0 pt-1 ml-2">{{ $t(`rarity.${text}`) }}</h2>
    <v-spacer />
    <template v-if="card.colors.length">
      <v-icon
        v-for="color in card.colors"
        :key="color"
        :icon="`mtg:${color}`"
        :size="36"
        class="mx-1"
      />
    </template>
    <v-icon
      v-else
      icon="mtg:C"
      :size="36"
    />
    <v-spacer />
  </div>
</template>

<script setup lang="ts">
import type { Artifact } from '@/types/artifacts/Artifact';
import { Rarity, type Creature } from '@/types/creatures/Creature';
import type { Enchantment } from '@/types/enchantments/Enchantment';
import type { Spell } from '@/types/spells/Spell';
import CardRarityIcon from './CardRarityIcon.vue';
import { computed, type ComputedRef } from 'vue';

const props = defineProps<{
  card: Creature | Artifact | Enchantment | Spell,
}>();

const rarity: ComputedRef<Rarity> = computed(() =>
  Object.values(props.card.pool).reduce((acc, x) => x > acc ? x : acc, Rarity.BOSS)
);

const text: ComputedRef<string> = computed(() => {
  if ((props.card as Creature).token) {
    return 'token';
  }
  switch (rarity.value) {
    case Rarity.COMMON:
      return 'common';
    case Rarity.UNCOMMON:
      return 'uncommon';
    case Rarity.RARE:
      return 'rare';
    default:
      return 'boss';
  }
});
</script>
