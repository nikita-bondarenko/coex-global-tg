<template>
   <button  :class="{ 'rounded-t-[10px]': isFirstItem, 'rounded-b-[10px]': isLastItem }"
    class="bg-dark px-[16px]  py-[11px] text-[17px] relative flex justify-between items-center gap-[16px] w-full">
    <slot />
    <span v-show="!isFirstItem" class="absolute h-[0.5px] w-[calc(100%-16px)] bg-[#3D3D3E] top-0 left-[16px]"></span>
  </button>
</template>

<script lang="ts" setup>
const props = defineProps<{isLastItem: boolean, isFirstItem: boolean}>()

</script>

<style>

</style>