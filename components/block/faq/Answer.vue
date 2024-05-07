<template>
  <div class="overflow-hidden transition-all" :style="`height: ${isOpen ? contentHeight : 0}px`">
    <div  ref="content"  class="bg-dark relative py-[16px] ">
      <span class="block text-[16px] leading-[20px] text-gray" v-html="text"></span>
    </div>
  </div>
</template>

<script lang="ts" setup>
const props = defineProps<{ isOpen: boolean, text: string }>()
const content = ref<HTMLDivElement | null>(null)
const contentHeight = ref(0)

onMounted(() => {
  contentHeight.value =  content.value?.clientHeight || 0
})
</script>

<style></style>