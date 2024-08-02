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
          Заявка № 12345 от {{ dayjs(new Date).format('DD.MM.YY') }}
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
.dp__instance_calendar {
  @apply w-[360px] max-w-[95vw]
}

.dp__calendar_header_item {
  @apply capitalize font-bold
}

.dp__arrow_top {
  @apply hidden
}

.dp__input, .dp__input_wrap {
  @apply hidden
}

.dp__range_between {
  @apply border-none
}

.dp__cell_inner {
  @apply flex-grow
}

.dp__calendar_item {
  @apply flex
}

.dp__month_year_wrap {
  @apply justify-center gap-[5px]
}

.dp__month_year_select {
  @apply w-fit text-[18px] font-bold
  /* @apply justify-end */
}

.dp__action_row {
  @apply flex-col gap-[25px]
}

.dp__action_buttons {
  @apply flex-col-reverse justify-center m-auto w-full max-w-[290px] gap-[7px] mt-[10px] mb-[30px]
}

.dp__action_button {
  @apply w-full bg-white h-[40px] text-[14px] font-bold rounded-[12px] text-center text-dark justify-center
}

.dp__action_cancel {
  @apply opacity-30
}

.dp__selection_preview {
  @apply max-w-none
}

.dp__cell_offset {
  @apply pointer-events-none
}

:root {
  /*General*/
  --dp-font-family: 'SF-Pro-Display', sans-serif;
  --dp-border-radius: 10px;
  /*Configurable border-radius*/
  --dp-cell-border-radius: 50px;
  /*Specific border radius for the calendar cell*/
  --dp-common-transition: all 0.1s ease-in;
  /*Generic transition applied on buttons and calendar cells*/

  /*Sizing*/
  --dp-button-height: 35px;
  /*Size for buttons in overlays*/
  --dp-month-year-row-height: 80px;
  /*Height of the month-year select row*/
  --dp-month-year-row-button-size: 35px;
  /*Specific height for the next/previous buttons*/
  --dp-button-icon-height: 20px;
  /*Icon sizing in buttons*/
  --dp-cell-size: 30px;
  /*Width and height of calendar cell*/
  --dp-cell-padding: 5px;
  /*Padding in the cell*/
  --dp-common-padding: 10px;
  /*Common padding used*/
  --dp-input-icon-padding: 35px;
  /*Padding on the left side of the input if icon is present*/
  --dp-input-padding: 6px 30px 6px 12px;
  /*Padding in the input*/
  --dp-menu-min-width: 260px;
  /*Adjust the min width of the menu*/
  --dp-action-buttons-padding: 2px 5px;
  /*Adjust padding for the action buttons in action row*/
  --dp-row-margin: 10px 0px;
  /*Adjust the spacing between rows in the calendar*/
  --dp-calendar-header-cell-padding: 0.5rem;
  /*Adjust padding in calendar header cells*/
  --dp-two-calendars-spacing: 10px;
  /*Space between multiple calendars*/
  --dp-overlay-col-padding: 0px;
  /*Padding in the overlay column*/
  --dp-time-inc-dec-button-size: 32px;
  /*Sizing for arrow buttons in the time picker*/
  --dp-menu-padding: 6px 28px;
  /*Menu padding*/

  /*Font sizes*/
  --dp-font-size: 15px;
  /*Default font-size*/
  --dp-preview-font-size: 0.8rem;
  /*Font size of the date preview in the action row*/
  --dp-time-font-size: 0.8rem;
  /*Font size in the time picker*/

  /*Transitions*/
  --dp-animation-duration: 0.1s;
  /*Transition duration*/
  --dp-menu-appear-transition-timing: cubic-bezier(.4, 0, 1, 1);
  /*Timing on menu appear animation*/
  --dp-transition-timing: ease-out;
  /*Timing on slide animations*/
}

.dp__theme_dark {
  --dp-background-color: #2C2C2D;
  --dp-text-color: #fff;
  --dp-hover-color: #484848;
  --dp-hover-text-color: #fff;
  --dp-hover-icon-color: #959595;
  --dp-primary-color: #fff;
  --dp-primary-disabled-color: #fff;
  --dp-primary-text-color: #1C1C1C;
  --dp-secondary-color: #656565;
  --dp-border-color: #2d2d2d;
  --dp-menu-border-color: #2d2d2d;
  --dp-border-color-hover: #aaaeb7;
  --dp-border-color-focus: #aaaeb7;
  --dp-disabled-color: #656565;
  --dp-disabled-color-text: #d0d0d0;
  --dp-scroll-bar-background: #212121;
  --dp-scroll-bar-color: #484848;
  --dp-success-color: #00701a;
  --dp-success-color-disabled: #428f59;
  --dp-icon-color: #959595;
  --dp-danger-color: #e53935;
  --dp-marker-color: #e53935;
  --dp-tooltip-color: #3e3e3e;
  --dp-highlight-color: rgb(0 92 178 / 20%);
  --dp-range-between-dates-background-color: #fff;
  --dp-range-between-dates-text-color: #1C1C1C;
  --dp-range-between-border-color: var(--dp-hover-color, #fff);
}
</style>