<template>
  <ModalLayout :is-loading="isLoading" :is-open="isOpen">
    <VueDatePicker @open="onDatepickerSubmit" @update-month-year="onMonthYearUpdate" @closed="emit('close')"
      :dark="true" ref="datepicker" v-model="date" @range-start="onRangeStart" @range-end="onRangeEnd"
      :enable-time-picker="false" range :max-date="new Date()" :action-row="{ showNow: false, showPreview: false }"
      :format-locale="ru" month-name-format="long" select-text="Запросить" cancel-text="Отмена">
    </VueDatePicker>
  </ModalLayout>
</template>

<script lang="ts" setup>
import type { DatePickerInstance } from "@vuepic/vue-datepicker"
import VueDatePicker from '@vuepic/vue-datepicker';
import '@vuepic/vue-datepicker/dist/main.css'
import dayjs from 'dayjs';
import { ru } from 'date-fns/locale';

const props = defineProps<{ isOpen: boolean, isLoading: boolean }>()
const emit = defineEmits<{ close: [], submit: [date: [Date, Date]] }>()
const datepicker = ref<DatePickerInstance>()
const date = ref<[Date, Date]>([new Date(new Date().setDate(new Date().getDate() - 7)), new Date()]);
const isStartDateLastUpdated = ref(false)
const isMobile = ref(true)
onMounted(() => {
  const platform = window.Telegram?.WebApp?.platform;
if (platform !== 'mobile') {
  isMobile.value = false
  console.log("Приложение открыто на компьютере");
} else {
  console.log("Приложение открыто на мобильном устройстве");
}
})
const onRangeStart = (d: Date) => {
  if (!isMobile.value) return
  if (!isStartDateLastUpdated.value) {
    //@ts-ignore
    date.value = [d, d]
    setTimeout(() => {
      isStartDateLastUpdated.value = true
    }, 200)
  }
}
const onRangeEnd = (d: Date) => {
  if (!isMobile.value) return
  if (isStartDateLastUpdated.value) {
    const utcStartDate = dayjs(date.value[0]).valueOf()
    const utcCurrentDate = dayjs(d).valueOf()
    if (utcCurrentDate < utcStartDate) {
      date.value[1] = date.value[0]
      date.value[0] = d
    }
    else {
      date.value[1] = d
    }
    setTimeout(() => {
      isStartDateLastUpdated.value = false
    }, 200)
  }
}
const disableOffsetCells = () => {
  const cells = document.querySelectorAll('.dp__calendar_item')
  Array.from(cells).forEach(cell => {
    if (cell.firstElementChild?.classList.value.includes('dp__cell_offset') || cell.firstElementChild?.classList.value.includes('dp__cell_disabled'))
      cell.classList.add('pointer-events-none')
  })
}
const onMonthYearUpdate = () => {
  setTimeout(disableOffsetCells, 300)
}
const onDatepickerSubmit = () => {
  nextTick(() => {
    const selectDateButton = document.querySelector('.dp__action_select')
    selectDateButton?.addEventListener('click', () => {
      emit('submit', date.value)
      emit('close')
    })
  })
}

watch(() => props.isOpen, (value) => {
  if (value) {
    datepicker.value?.openMenu()
  }
})
</script>

<style></style>