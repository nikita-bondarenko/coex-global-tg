<template>
  <button @click.prevent="emits('input', !value)" 
    class="bg-dark px-[16px] py-[11px] relative  w-full flex items-center gap-[20px] button rounded-t-[10px] rounded-b-[10px] justify-between">
    <slot />
    <span v-if="!value" class=" rounded-full w-[20px] h-[20px] border-[1px] flex items-center justify-center border-[rgba(235_235_245_0.30)] bg-transparent" >
    </span>
    <SvgSign v-else class="w-[20px] h-[20px]"></SvgSign>
  </button>
</template>

<script lang="ts" setup>
defineProps<{value:boolean}>()
const emits = defineEmits<{input: [value:boolean]}>()
</script>

<style>

</style>