<template>
  <div class="overflow-hidden" :style="`height: ${isOpen ? contentHeight : 0}px`">
    <div ref="content" :class="{ ' pb-[16px] z-10 bg-dark': isQuestion, ' pt-[16px] z-0': isAnswer }"
      class="bg-dark relative ">
      <TextNormal v-if="isQuestion">{{ text }}</TextNormal>
      <span v-else class="block text-[12px] leading-[15px] text-gray" v-html="text"></span>
      <span v-show="isOpen" v-if="isQuestion"
        class="absolute h-[0.5px]  bg-[#3D3D3E] bottom-0 left-[0px] right-[-16px]"></span>
      <SvgArrow v-if="isQuestion" class=" absolute top-[8px] right-[5px] transition-all"
        :class="{ ' rotate-[-90deg]': !isOpen, 'rotate-[90deg]': isOpen }"></SvgArrow>
    </div>
  </div>
</template>

<script lang="ts" setup>
type Props = {
  isQuestion?: boolean,
  isAnswer?: boolean,
  isOpen?: boolean,
  text: string
}

const props = defineProps<Props>()

const content = ref<HTMLDivElement | null>(null)
const contentHeight = ref(0)

onMounted(() => {
  contentHeight.value =  content.value?.clientHeight || 0
})
</script>

<style></style>