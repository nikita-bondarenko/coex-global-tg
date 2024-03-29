<template>
   <NuxtLink  class="px-[16px] py-[4px] flex items-center justify-between col-span-1 rounded-[10px] bg-dark  text-[17px] font-medium leading-[22px]"><slot/>
  <div class="flex flex-col items-center gap-[4px]">
    <SvgArrow class="rotate-[-90deg] h-[14px] w-[8px] shrink-0"></SvgArrow>
    <SvgArrow class="rotate-[90deg] h-[14px] w-[8px] shrink-0"></SvgArrow>
  </div>
  </NuxtLink>
</template>

<script lang="ts" setup>

</script>

<style>

</style>