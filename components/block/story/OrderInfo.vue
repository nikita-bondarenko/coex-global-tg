<template>
  <div>
    <TextBlock class="flex items-center justify-between">
      <TextLight>
        {{ date }}
      </TextLight>
      <TextLight>
        № {{ id }}
      </TextLight>
    </TextBlock>
    <BlockStoryOrderInfoItem :is-first-item="true">
    <span class="flex items-center gap-[10px]">
      {{ givenCurrencyInfo }}
      <SvgArrow></SvgArrow>
      {{ gotCurrencyInfo }}
    </span>
    </BlockStoryOrderInfoItem>
    <BlockStoryOrderInfoItem  :is-last-item="true">
    {{ placeInfo }}
    </BlockStoryOrderInfoItem>

  </div>
</template>

<script lang="ts" setup>
import type {OrderPerTime} from '~/composables/ordersPerTime'
const props = defineProps<OrderPerTime>()
</script>

<style></style>