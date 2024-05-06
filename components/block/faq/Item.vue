<template>
  <div class="p-[16px] pb-0 rounded-[12px] bg-dark overflow-hidden">
    <BlockFaqQuestion  @click="isAnswerOpen = !isAnswerOpen" :is-open="isAnswerOpen">{{ typograf.execute(question) }}
    </BlockFaqQuestion>
    <BlockFaqAnswer :text="typograf.execute(answer)" :is-open="isAnswerOpen" >
    </BlockFaqAnswer>
  </div>
</template>

<script lang="ts" setup>
import type { Faq } from '~/pages/faq.vue';


const props = defineProps<Faq>()

const isAnswerOpen = ref(false)


</script>

<style></style>