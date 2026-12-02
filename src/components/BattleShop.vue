<template>
  <div>
    <div class="wrapper">
      <div class="d-flex position-relative">
        <h1 class="my-2 text-center w-100 beleren-small-caps">
          {{ $t('shop.title') }}
        </h1>
        <text-button
          :text="$t('shop.reroll', [game.rerolls])"
          size="40"
          class="reroll-btn"
          @click="reroll"
          :disabled="!game.rerolls"
        />
      </div>
      <v-row class="ma-6 shop-content">
        <template v-if="game.shopContent.creature">
          <v-col
            class="d-flex flex-column ma-auto hover-scale"
            @click="addCreature(buildCreature(game.shopContent.creature))"
          >
            <character-portrait :character="buildCreature(game.shopContent.creature)" :size="200" />
            <h2 class="mt-3 mb-0 text-center">{{ $t(`creatures.name.${buildCreature(game.shopContent.creature).name}`) }}</h2>
            <h3 class="my-0 text-center">{{ $t('creatures.one') }}</h3>
          </v-col>
          <v-col cols="auto">
            <v-divider
              vertical
              opacity=".7"
              thickness="3"
              gradient
              class="h-100"
            />
          </v-col>
        </template>
        <template v-if="game.shopContent.artifact">
          <v-col
            class="d-flex flex-column ma-auto hover-scale"
            @click="addArtifact(buildArtifact(game.shopContent.artifact))"
          >
            <artifact-portrait :artifact="buildArtifact(game.shopContent.artifact)" :size="200" />
            <h2 class="mt-3 mb-0 text-center">{{ $t(`artifacts.name.${buildArtifact(game.shopContent.artifact).name}`) }}</h2>
            <h3 class="my-0 text-center">{{ $t('artifacts.one') }}</h3>
          </v-col>
          <v-col cols="auto">
            <v-divider
              vertical
              opacity=".7"
              thickness="3"
              gradient
              class="h-100"
            />
          </v-col>
        </template>
        <template v-if="game.shopContent.enchantment">
          <v-col
            class="d-flex flex-column ma-auto hover-scale"
            @click="addEnchantment(buildEnchantment(game.shopContent.enchantment))"
          >
            <enchantment-portrait :enchantment="buildEnchantment(game.shopContent.enchantment)" :size="230" />
            <h2 class="mt-3 mb-0 text-center">{{ $t(`enchantments.name.${buildEnchantment(game.shopContent.enchantment).name}`) }}</h2>
            <h3 class="my-0 text-center">{{ $t('enchantments.one') }}</h3>
          </v-col>
          <v-col cols="auto">
            <v-divider
              vertical
              opacity=".7"
              thickness="3"
              gradient
              class="h-100"
            />
          </v-col>
        </template>
        <template v-if="game.shopContent.spell">
          <v-col
            class="d-flex flex-column ma-auto hover-scale"
            @click="addSpell(buildSpell(game.shopContent.spell))"
          >
            <spell-portrait :spell="buildSpell(game.shopContent.spell)" :size="200" />
            <h2 class="mt-3 mb-0 text-center">{{ $t(`spells.name.${buildSpell(game.shopContent.spell).name}`) }}</h2>
            <h3 class="my-0 text-center">{{ $t('spells.one') }}</h3>
          </v-col>
          <v-col cols="auto">
            <v-divider
              vertical
              opacity=".7"
              thickness="3"
              gradient
              class="h-100"
            />
          </v-col>
        </template>
        <template v-if="game.shopContent.rerolls">
          <v-col
            class="d-flex flex-column ma-auto hover-scale"
            @click="addRerolls"
          >
            <ui-card src="ui/reroll.jpg" :size="200" />
            <h2 class="mt-3 mb-0 text-center">{{ $t('shop.rerolls.title') }}</h2>
            <h3 class="my-0 text-center">{{ $t('shop.rerolls.text') }}</h3>
          </v-col>
          <v-col cols="auto">
            <v-divider
              vertical
              opacity=".7"
              thickness="3"
              gradient
              class="h-100"
            />
          </v-col>
        </template>
        <v-col
          class="d-flex flex-column ma-auto hover-scale"
          @click="healTeam"
        >
          <ui-card src="ui/heal.jpg" :size="200" />
          <h2 class="mt-3 mb-0 text-center">{{ $t('shop.heal.title') }}</h2>
          <h3 class="my-0 text-center">{{ $t('shop.heal.amount', [10]) }}</h3>
        </v-col>
      </v-row>
    </div>
  
    <team-detail-dialog
      v-model="showTeamDetail"
      :creature="creatureToAdd"
      :artifact="artifactToAdd"
      :enchantment="enchantmentToAdd"
      :spell="spellToAdd"
      @edited="commitTeamEdit"
    />
  </div>
</template>

<script setup lang="ts">
import { useGameStore } from '@/stores/gameStore';
import type { Game } from '@/types/Game';
import type { Artifact } from '@/types/artifacts/Artifact.ts';
import { buildArtifact } from '@/types/artifacts/artifacts';
import type { Creature } from '@/types/creatures/Creature.ts';
import { buildCreature } from '@/types/creatures/creatures';
import type { Enchantment } from '@/types/enchantments/Enchantment.ts';
import { buildEnchantment } from '@/types/enchantments/enchantments.ts';
import { GameUtils } from '@/utils/GameUtils.ts';
import { ref, type Ref } from 'vue';
import ArtifactPortrait from './ArtifactPortrait.vue';
import CharacterPortrait from './CharacterPortrait.vue';
import EnchantmentPortrait from './EnchantmentPortrait.vue';
import TeamDetailDialog from './TeamDetailDialog.vue';
import UiCard from './UiCard.vue';
import type { Spell } from '@/types/spells/Spell.ts';
import { buildSpell } from '@/types/spells/spells.ts';
import SpellPortrait from './SpellPortrait.vue';
import TextButton from './TextButton.vue';
import { ShopUtils } from '@/utils/ShopUtils.ts';

const game: Game = useGameStore().current!;

const emits = defineEmits(['close']);

const showTeamDetail: Ref<boolean> = ref(false);
const creatureToAdd: Ref<Creature | undefined> = ref();
const artifactToAdd: Ref<Artifact | undefined> = ref();
const enchantmentToAdd: Ref<Enchantment | undefined> = ref();
const spellToAdd: Ref<Spell | undefined> = ref();

function addCreature(creature: Creature) {
  creatureToAdd.value = creature;
  artifactToAdd.value = undefined;
  enchantmentToAdd.value = undefined;
  spellToAdd.value = undefined;
  showTeamDetail.value = true;
}

function addArtifact(artifact: Artifact) {
  creatureToAdd.value = undefined;
  artifactToAdd.value = artifact;
  enchantmentToAdd.value = undefined;
  spellToAdd.value = undefined;
  showTeamDetail.value = true;
}

function addEnchantment(enchantment: Enchantment) {
  creatureToAdd.value = undefined;
  artifactToAdd.value = undefined;
  enchantmentToAdd.value = enchantment;
  spellToAdd.value = undefined;
  showTeamDetail.value = true;
}

function addSpell(spell: Spell) {
  creatureToAdd.value = undefined;
  artifactToAdd.value = undefined;
  enchantmentToAdd.value = undefined;
  spellToAdd.value = spell;
  showTeamDetail.value = true;
}

function healTeam() {
  const maxHp: number = GameUtils.getTotalHp(game);
  game.hp = Math.min(maxHp, game.hp + .1 * maxHp);
  emits('close');
}

function addRerolls() {
  game.rerolls = Math.min(GameUtils.getMaxRerolls(game), game.rerolls + 2);
  emits('close');
}

function commitTeamEdit() {
  showTeamDetail.value = false;
  emits('close');
}

function reroll() {
  if (game.rerolls) {
    game.rerolls--;
    game.shopContent = ShopUtils.getShop(game);
  }
}
</script>

<style lang="scss" scoped>
.reroll-btn {
  position: absolute;
  right: 20px;
  top: 50%;
  transform: translateY(-50%);
}

.wrapper {
  user-select: none;
  touch-action: none;
  position: relative;
  padding: 20px;

  &::before {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    content: '';
    background: #000a;
    border-radius: 40px;
    z-index: -1;
  }

  &:after {
    position: absolute;
    top: -20px;
    left: -20px;
    right: -20px;
    bottom: -20px;
    content: '';
    border-image: url(/ui/metal-frame.png) 100 / 80px round;
    pointer-events: none;
  }
}

.shop-content {
  width: max-content;

  .v-col:not(.v-col--cols-auto) {
    width: 300px;
  }
}
</style>
