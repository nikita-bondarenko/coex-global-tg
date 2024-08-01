<template>
  <img :class="img.class" :src="img.src" alt="">
</template>

<script lang="ts" setup>
const props = defineProps<{cardNumber: string}>()
const img = reactive({src:'', class: ''})
watch(() => props.cardNumber, (value) => {
  const { img:src, className} = getCardType(value.trim())
  img.src = src
  img.class = className
})


</script>

<style>

</style>