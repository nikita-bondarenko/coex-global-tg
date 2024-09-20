<template>
  <div>
    <TextBlock class="flex items-center justify-between">
      <div class="flex gap-[6px]">
        <TextLight>
        {{ date }}
      </TextLight>
      <TextLight>
        {{ time }}
      </TextLight>
      </div>
      <div class="flex items-center gap-[10px]">
        <TextLight>  № {{ id }}     </TextLight>
      <BlockStoryOrderStatus :status-type="status_app"></BlockStoryOrderStatus>
      </div>
        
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
const time = dayjs(props.created_at).format('hh:mm')
</script>

<style></style>