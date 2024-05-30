<template>
  <NuxtLink v-if="to" :to="to" class="sticky block bottom-[10px] w-full text-black text-[17px] font-semibold leading-[22px] text-center bg-white rounded-[10px] p-[16px]">
    <slot></slot>
  </NuxtLink>

  <button v-else class="sticky block bottom-[10px] w-full text-black text-[17px] font-semibold leading-[22px] text-center bg-white rounded-[10px] p-[16px]">
    <slot></slot>
  </button>
</template>

<script lang="ts" setup>
const props = defineProps<{to?:string}>()
</script>

<style>

</style>