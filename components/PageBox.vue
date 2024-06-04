<template>
  <div :key="route.fullPath">
    <slot></slot>
  </div>
</template>

<script lang="ts" setup>
const route = useRoute()

</script>

<style>

</style>