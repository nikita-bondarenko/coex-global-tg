<template>
         <img class="w-[19px] h-[18px] object-contain" v-show="!!icon" :src="icon" alt="Флаг">

</template>

<script lang="ts" setup>
const props = defineProps<{icon?: string}>()
</script>

<style>

</style>