<template>
  <div ref="content" class="pb-[16px] bg-dark relative pr-[30px]">
    <TextNormal>
      <slot></slot>
    </TextNormal>
    <span v-show="isOpen" class="absolute h-[0.5px]  bg-[#3D3D3E] bottom-0 left-[0px] right-[-16px]"></span>
    <SvgArrow class=" absolute top-[6px] right-[5px] transition-all"
      :class="{ ' rotate-[90deg]': !isOpen, 'rotate-[-90deg]': isOpen }"></SvgArrow>
  </div>
</template>

<script lang="ts" setup>
const props = defineProps<{ isOpen: boolean }>() 
</script>

<style></style>