<template>
  <div :key="route.fullPath" class="flex flex-col gap-[20px]">
    <slot></slot>
  </div>
</template>

<script lang="ts" setup>
const route = useRoute()

</script>

<style>

</style>