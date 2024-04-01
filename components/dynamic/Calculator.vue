<template>
  <BlockCommon class="pt-[20px] pb-[9px] px-[16px]">
    <slot class="" name="givenCurrencyInput"></slot>
    <button @click="emits('changeCurrencies')" class="bg-white rounded-[5px] flex items-center justify-center mt-[7px] mb-[13px] h-[30px] w-full">
      <SvgChangeBetween></SvgChangeBetween>
    </button>
    <slot name="gotCurrencyInput"></slot>
  </BlockCommon>


</template>

<script lang="ts" setup>
const emits = defineEmits<{changeCurrencies: []}>()

</script>

<style></style>