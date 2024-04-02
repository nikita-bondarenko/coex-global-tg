<template>
  <Teleport to="#teleports">
    <div class="fixed z-50 top-0 left-0 right-0 bottom-0 transition-all"
      :class="{ 'bg-black bg-opacity-60 pointer-events-auto': isOpen, 'opacity-0 pointer-events-none': !isOpen }">
      <div
        class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] w-[270px] rounded-[14px] bg-white overflow-hidden">
        <div class="flex flex-col items-center pt-[19px] pb-[17px]">
          <h2 class="text-center text-[17px] leading-[22px] font-semibold max-w-[150px] mb-[2px] text-[#000]">
            Вы ещё не провели
            ни одного обмена</h2>
          <p class="text-center text-[13px] font-normal leading-[18px] text-[#000]">Хотите начать обмен?</p>
        </div>
        <div class="grid grid-cols-2">
          <ButtonStoryModal class="border-r-[0.15px]" to="/">Отмена</ButtonStoryModal>
          <ButtonStoryModal class="border-l-[0.15px]" to="/order">Ок</ButtonStoryModal>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script lang="ts" setup>
const props = defineProps<{ isOpen: boolean }>()
</script>

<style scoped>

</style>