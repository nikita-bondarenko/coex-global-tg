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
      {{ `${amount_give} ${currency_give}` }}
      <SvgArrow></SvgArrow>
      {{ `${amount_receive} ${currency_receive}` }}
    </span>
    </BlockStoryOrderInfoItem>
    <BlockStoryOrderInfoItem  :is-last-item="true">
    {{ `${country}, ${city}` }}
    </BlockStoryOrderInfoItem>

  </div>
</template>

<script lang="ts" setup>
import dayjs from 'dayjs';
import type { OrderInfo } from '~/pages/story/index.vue';
const props = defineProps<OrderInfo>()

const date = dayjs(props.created_at).format('DD.MM.YYYY')
</script>

<style></style>