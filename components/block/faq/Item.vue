<template>
  <div class="p-[16px] pb-0 rounded-[12px] bg-dark overflow-hidden">
    <BlockFaqQuestion  @click="isAnswerOpen = !isAnswerOpen" :is-open="isAnswerOpen">{{ question }}
    </BlockFaqQuestion>
    <BlockFaqAnswer :text="answer" :is-open="isAnswerOpen" >
    </BlockFaqAnswer>
  </div>
</template>

<script lang="ts" setup>
import type { Faq } from '~/composables/faqs'
const props = defineProps<Faq>()

const isAnswerOpen = ref(false)


</script>

<style></style>