<template>
  <NuxtLink v-if="to" :to="to" class="mb-[10px] w-full flex items-center justify-center text-black text-[17px] font-normal leading-[22px] text-center bg-white rounded-[12px] min-h-[50px]">
    <slot></slot>
  </NuxtLink>
  <button v-else  class="mb-[10px] w-full flex items-center justify-center text-black text-[17px] font-normal leading-[22px] text-center bg-white rounded-[12px] min-h-[50px]">
    <slot></slot>
  </button>
  </template>

<script lang="ts" setup>
const props = defineProps<{to?:string}>()
</script>

<style>

</style>