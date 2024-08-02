<template>
  <NuxtLink v-if="to" :to="to" class="rounded-[12px] flex items-center justify-center bg-gray w-full min-h-[50px] ">
    <TextNormal><slot></slot></TextNormal>
  </NuxtLink>
  <button v-else class="rounded-[12px] flex items-center justify-center bg-gray w-full min-h-[50px] ">
    <TextNormal><slot></slot></TextNormal>
  </button>
</template>

<script lang="ts" setup>
defineProps<{to?:string}>()
</script>

<style>

</style>