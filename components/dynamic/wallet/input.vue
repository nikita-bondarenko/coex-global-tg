<template>
  <input :placeholder="placeholder" :value="value" @input.trim="inputHandler"
    class="text-[17px] leading-[22px] text-white py-[11px] px-[16px] rounded-[10px] block bg-dark w-full placeholder:text-gray" type="text">
</template>

<script lang="ts" setup>
defineProps<{ value: string , placeholder?: string }>()
const emits = defineEmits<{ input: [value: string] }>()
const inputHandler = (e: Event) => {
  //@ts-ignore
  emits('input', e.target.value)
}
</script>

<style></style>