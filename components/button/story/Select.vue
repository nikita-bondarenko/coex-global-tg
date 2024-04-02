<template>
  <ButtonRateSelect :class="{'flex-grow': !isLastChild}" :to="linkUrl">
    <span class="flex flex-col gap-[0px] pr-[12px]">
      <TextSmall class="mb-[-3px]">
        {{ selectLabel }}
      </TextSmall>
      <TextRateSelect>
        {{ selectValue }}
       </TextRateSelect>
    </span>
  </ButtonRateSelect>
</template>

<script lang="ts" setup>
import type {StorySelectProps} from '~/utils/useStorySelectorData'

const props = defineProps<StorySelectProps & {isLastChild: boolean}>()
</script>

<style></style>