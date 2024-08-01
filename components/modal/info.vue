<template>
  <ModalLayout :is-open="isOpen" :is-loading="!!isLoading">
    <div
      class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] w-[270px] rounded-[14px] bg-white overflow-hidden">
      <div class="flex flex-col items-center pt-[19px] pb-[17px]">
        <h2 class="text-center text-[17px] leading-[22px] font-semibold max-w-[220px] mb-[2px] text-[#000]">
          {{ title }}</h2>
        <p class="text-center text-[13px] font-normal leading-[18px] text-[#000] max-w-[220px]">{{ subtitle }}</p>
      </div>
      <div class="grid grid-cols-2">
        <ButtonStoryModal class="border-r-[0.15px]" @click="emits('cancel')">Отмена</ButtonStoryModal>
        <ButtonStoryModal class="border-l-[0.15px]" @click="emits('confirm')">{{ confirmButtonText ? confirmButtonText :
          'Ок' }}
        </ButtonStoryModal>
      </div>
    </div>
  </ModalLayout>
</template>

<script lang="ts" setup>
const props = defineProps<{ isOpen: boolean, title: string, subtitle: string, confirmButtonText?: string, isLoading?: boolean }>()
const emits = defineEmits<{ cancel: [], confirm: [] }>()
</script>

<style scoped></style>