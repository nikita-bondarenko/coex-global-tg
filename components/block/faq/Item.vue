<template>
  <div class="p-[16px] pb-0 rounded-[12px] bg-dark overflow-hidden">
    <BlockFaqQuestion  @click="isAnswerOpen = !isAnswerOpen" :is-open="isAnswerOpen">{{ typograf.execute(title) }}
    </BlockFaqQuestion>
    <BlockFaqAnswer :text="typograf.execute(description)" :is-open="isAnswerOpen" >
    </BlockFaqAnswer>
  </div>
</template>

<script lang="ts" setup>
import type { FetchedFaq } from '~/pages/faq.vue';


const props = defineProps<FetchedFaq>()

const isAnswerOpen = ref(false)


</script>

<style></style>