<template>
  <div class="grid grid-cols-2 gap-[6px]">
    <BlockCommon class="relative col-span-2 px-[48px] flex justify-between items-center min-h-[64px]">
      <TextNormal> USDT/{{ currency.name }}</TextNormal>
      <span
        :class="`block absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] w-[32px] h-[32px] bg-no-repeat bg-center bg-contain`" :style="`background-image: url('${currency.iconUrl}')`"></span>
      <TextNormal>{{ currency.name }}/USDT</TextNormal>
    </BlockCommon>
    <BlockRateCurrencyValue>{{currency.bid  }}</BlockRateCurrencyValue>
    <BlockRateCurrencyValue>{{ currency.ask }}</BlockRateCurrencyValue>
  </div>
</template>
<script lang="ts" setup>
const props = defineProps<{ currency: CurrencyWithIcon }>()
</script>

<style></style>