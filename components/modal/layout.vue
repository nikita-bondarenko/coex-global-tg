<template>
  <Teleport to="#teleports">
    <div class="fixed z-50 top-0 left-0 right-0 bottom-0 transition-all"
      :class="{ 'bg-black bg-opacity-60 pointer-events-auto': !isLoading && isOpen, 'opacity-0 pointer-events-none': !isOpen, 'pointer-events-none animate-pulse bg-black bg-opacity-60': isLoading }">
      <slot></slot>
    </div>
  </Teleport>
</template>

<script lang="ts" setup>
defineProps<{ isOpen: boolean, isLoading?: boolean }>()
</script>

<style></style>