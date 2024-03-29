<template>
  <button ref="button" :class="{ 'rounded-t-[10px]': isFirstItem, 'rounded-b-[10px]': isLastItem }"
    class="bg-dark px-[16px] py-[11px] relative  w-full flex items-center gap-[20px]">
    <span v-if="!isCurrent" class=" rounded-full w-[20px] h-[20px] border-[1px] flex items-center justify-center border-[rgba(235_235_245_0.30)] bg-transparent" >
    </span>
    <SvgSign v-else class="w-[20px] h-[20px]"></SvgSign>
    <slot />
    <span v-show="!isFirstItem" class="absolute h-[0.5px] w-[calc(100%-16px)] bg-[#3D3D3E] top-0 left-[16px]"></span>
  </button>
</template>

<script lang="ts" setup>

const props = defineProps<{ isLastItem: boolean, isFirstItem: boolean, isCurrent: boolean }>()


</script>

<style></style>