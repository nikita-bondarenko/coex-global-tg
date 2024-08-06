<template>
  <PageBox>
    <BlockBody>
      <div>
        <ButtonMain @click="isDateModalOpen = true" class="flex items-center justify-center gap-[20px]">Заказать
          выписку
        </ButtonMain>
        <TextBlock class="px-0">
          <TextLight>Обратите внимание, что в истории отображаются только 10 последних операций. Для детальной выписки
            нажмите “Заказать&nbsp;выписку”.</TextLight>
        </TextBlock>
      </div>
      <BlockReferralStoryItem v-for="transaction in history" :transaction="transaction" :key="transaction.created_at">
      </BlockReferralStoryItem>
    </BlockBody>
    <DynamicDatePicker @submit="onDatepickerSubmit" @close="isDateModalOpen = false" :is-open="isDateModalOpen" :is-loading="isRequestLoading"></DynamicDatePicker>
    <ModalResult :is-open="isRequestSuccessModalOpen" :icon="'✅'"
      :title="`Заказ на выписку от ${dayjs(date[0]).format('DD.MM.YY')} до ${dayjs(date[1]).format('DD.MM.YY')} выполнен`"
      :subtitle="'Файл с выпиской вы сможете найти в чате с оператором '">
      <template #info>
        <TextNormal class="text-center">
          Заявка от {{ dayjs(new Date).format('DD.MM.YY') }}
        </TextNormal>
      </template>
      <template #buttons>
        <ButtonSecondary :to="'/referral-program'">Вернуться в Личный Кабинет</ButtonSecondary>
      </template>
    </ModalResult>
    <ModalResult :is-open="isRequestFailed && isRequestStatus404" :icon="'❌'"
      :title="`Заказ на выписку от ${dayjs(date[0]).format('DD.MM.YY')} до ${dayjs(date[1]).format('DD.MM.YY')} не выполнен`"
      :subtitle="'В этот период мы не нашли у вас ни одной транзакции'">
      <template #info>
        <TextNormal class="text-center">
          Пожалуйста, повторите операцию, выбрав другой промежуток времени
        </TextNormal>
      </template>
      <template #buttons>
        <ButtonSecondary @click="isRequestFailed = false">Хорошо</ButtonSecondary>
      </template>
    </ModalResult>
    <ModalRequestError :is-open="isRequestFailed && !isRequestStatus404" @close="isRequestFailed = false">
    </ModalRequestError>
  </PageBox>
</template>
<script lang="ts" setup>
import dayjs from 'dayjs';
const userStore = useMyUserStore()
const { history, userId } = storeToRefs(userStore)
const isDateModalOpen = ref(false)
const isRequestLoading = ref(false)
const isRequestSuccessModalOpen = ref(false)
const isRequestFailed = ref(false)
const isRequestStatus404 = ref(false)
const date = ref<[Date,Date]>([new Date(),new Date()])
const onDatepickerSubmit = async (dateFromPicker: [Date, Date]) => {
  date.value = dateFromPicker
  console.log(dateFromPicker)
  try {
    const body = {
      user_id: userId.value,
      date_from: dayjs(dateFromPicker[0]).format('YYYY-MM-DD'),
      date_to: dayjs(dateFromPicker[1]).format('YYYY-MM-DD'),
    }
    isRequestLoading.value = true
    const result = await $fetch(BASE_URL + 'user-balance/range/', {
      method: "POST",
      body
    })
    isRequestSuccessModalOpen.value = true
  } catch (e: any) {
    isRequestFailed.value = true
    if (e.status === 404) isRequestStatus404.value = true
    else isRequestStatus404.value = false
  } finally {
    isRequestLoading.value = false
  }
}


</script>

<style>

</style>