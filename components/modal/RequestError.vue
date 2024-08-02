<template>
 <ModalResult :is-open="isOpen" :icon="'❌'"
    :title="`Произошла ошибка при отправке запроса`"
      :subtitle="'Если ошибка повторяется, напишите об этом в чат бота'">
      <template #info>
        <TextNormal class="text-center">
          Пожалуйста, повторите операцию
        </TextNormal>
      </template>
      <template #buttons>
        <ButtonSecondary @click="emit('close')">Хорошо</ButtonSecondary>
      </template>
    </ModalResult>
</template>

<script lang="ts" setup>
defineProps<{isOpen:boolean}>()
const emit = defineEmits<{close:[]}>()
</script>

<style>

</style>