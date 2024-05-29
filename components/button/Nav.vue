<template>
  <NuxtLink v-if="to" :to="to":class="{ 'rounded-t-[10px]': isFirstItem, 'rounded-b-[10px]': isLastItem }"
    class="bg-dark px-[18px] pr-[40px] py-[11px] relative block w-full">
    <slot />
    <span v-show="!isFirstItem" class="absolute h-[0.5px] w-[calc(100%-16px)] bg-[#3D3D3E] top-0 left-[16px]"></span>
    <SvgArrow class="absolute top-[50%] translate-y-[-50%] right-[16px]"></SvgArrow>
  </NuxtLink>
  <button v-else :class="{ 'rounded-t-[10px]': isFirstItem, 'rounded-b-[10px]': isLastItem }"
    class="bg-dark px-[18px] pr-[40px] py-[11px] relative block w-full  cursor-pointer text-left">
    <slot />
    <span v-show="!isFirstItem" class="absolute h-[0.5px] w-[calc(100%-16px)] bg-[#3D3D3E] top-0 left-[16px]"></span>
    <SvgArrow class="absolute top-[50%] translate-y-[-50%] right-[16px]"></SvgArrow>
  </button>
  
</template>

<script lang="ts" setup>

const props = defineProps<{isLastItem: boolean, isFirstItem: boolean, to?: string}>()

</script>

<style></style>