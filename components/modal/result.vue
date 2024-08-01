<template>
  <ModalLayout :is-open="isOpen">
    <div
      class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] min-w-[360px] rounded-[14px] bg-white overflow-hidden">
      <BlockCommon class="px-[28px] py-[40px]">
        <BlockAcceptedDevided>
          <span v-if="icon" class="block text-[22px] leading-[28px] mb-[5px]">{{ icon }}</span>
          <h1 class="text-[22px] leading-[28px] font-semibold text-center max-w-[200px] mb-[10px]">{{ title }}</h1>
          <TextAcceptedNormal class="max-w-[270px]">{{ subtitle }}</TextAcceptedNormal>
        </BlockAcceptedDevided>
        <BlockAcceptedDevided>
          <slot name="info"></slot>
        </BlockAcceptedDevided>
        <slot name="buttons"></slot>
      </BlockCommon>
    </div>
  </ModalLayout>
</template>

<script lang="ts" setup>
defineProps<{ isOpen: boolean, title: string, subtitle: string, icon?: string }>()
</script>

<style></style>