<template>
  <div class="flex flex-col " :class="{'mt-[-20px]': !isChangeDisabled}">
    <button v-if="!isChangeDisabled" @click="emits('changeCurrencies')" class=" button-change gap-[10px] rounded-[5px] flex items-center  justify-end my-[5px]  h-[30px]">
      <TextLight class="uppercase">Сменить</TextLight><SvgChangeBetween></SvgChangeBetween>
    </button>
  
  <BlockCommon class="pt-[20px] pb-[9px] px-[16px]">
    <slot class="" name="givenCurrencyInput"></slot>
    <span  class=" block h-[0.5px] w-[calc(100%+16px)] mt-[10px] mb-[7px] mr-[-16px] bg-[#3D3D3E] ml-auto"></span>

    <slot name="gotCurrencyInput"></slot>
  </BlockCommon>
</div>

</template>

<script lang="ts" setup>
const emits = defineEmits<{changeCurrencies: []}>()
defineProps<{isChangeDisabled?: boolean}>()
</script>

<style></style>