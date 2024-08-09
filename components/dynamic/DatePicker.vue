<template>
  <ModalLayout :is-loading="isLoading" :is-open="isOpen">
    <VueDatePicker
      @open="onDatepickerSubmit"
      @update-month-year="onMonthYearUpdate"
      @closed="emit('close')"
      :dark="true"
      ref="datepicker"
      v-model="date"
      @range-start="onRangeStart"
      @range-end="onRangeEnd"
      :enable-time-picker="false"
      range
      :max-date="new Date()"
      :action-row="{ showNow: false, showPreview: false }"
      :format-locale="ru"
      month-name-format="long"
      select-text="Запросить"
      cancel-text="Отмена"
    >
    </VueDatePicker>
  </ModalLayout>
</template>

<script lang="ts" setup>
import type { DatePickerInstance } from "@vuepic/vue-datepicker";
import VueDatePicker from "@vuepic/vue-datepicker";
import "@vuepic/vue-datepicker/dist/main.css";
import dayjs from "dayjs";
import { ru } from "date-fns/locale";

const props = defineProps<{ isOpen: boolean; isLoading: boolean }>();
const emit = defineEmits<{ close: []; submit: [date: [Date, Date]] }>();
const datepicker = ref<DatePickerInstance>();
const date = ref<[Date, Date]>([
  new Date(new Date().setDate(new Date().getDate() - 7)),
  new Date(),
]);
const dateFromTabs = ref<[Date, Date]>([new Date(), new Date()]);
const isStartDateLastUpdated = ref(false);
const finalDate = computed(() => {
  if (date.value[0] || date.value[1]) {
    return date.value;
  } else {
    return dateFromTabs.value;
  }
})
const getDateRangePreview  = (range: [Date, Date | undefined]) => {
  const [start, end] = range;
  return dayjs(start).format('DD.MM.YYYY') +' - '+ (end ? dayjs(end).format('DD.MM.YYYY') : '..?');
}
watch(finalDate, (value) => {
  const preview = document.querySelector('.dp__preview')
  if (preview) {
    preview.textContent = getDateRangePreview(value);
  }
}, { deep: true});

const onRangeStart = (d: Date) => {
  if (!isStartDateLastUpdated.value) {
    //@ts-ignore
    date.value = [d, undefined];
    setTimeout(() => {
      isStartDateLastUpdated.value = true;
    }, 200);
  }
};
const onRangeEnd = (d: Date) => {
  if (isStartDateLastUpdated.value) {
    const utcStartDate = dayjs(date.value[0]).valueOf();
    const utcCurrentDate = dayjs(d).valueOf();
    if (utcCurrentDate < utcStartDate) {
      date.value[1] = date.value[0];
      date.value[0] = d;
    } else {
      date.value[1] = d;
    }
    setTimeout(() => {
      isStartDateLastUpdated.value = false;
    }, 200);
  }
};
const disableOffsetCells = () => {
  const cells = document.querySelectorAll(".dp__calendar_item");
  Array.from(cells).forEach((cell) => {
    if (
      cell.firstElementChild?.classList.value.includes("dp__cell_offset") ||
      cell.firstElementChild?.classList.value.includes("dp__cell_disabled")
    )
      cell.classList.add("pointer-events-none");
  });
};
const onMonthYearUpdate = () => {
  setTimeout(disableOffsetCells, 300);
};

const onDatepickerSubmit = () => {
  nextTick(() => {
    const selectDateButton = document.querySelector(".dp__action_select");
    selectDateButton?.addEventListener("click", () => {
      emit("submit", finalDate.value);
      emit("close");
    });
  });
};

watch(
  finalDate,
  (value) => {
    const selectButton = document.querySelector(".dp__action_select");
    if (!value[0] || !value[1]) selectButton?.classList.add("disabled");
    else selectButton?.classList.remove("disabled");
  },
  { deep: true }
);

const createTabs = () => {
  const tabs = document.createElement("div");
  tabs.classList.add("dp__tabs", "not-active");
  return tabs;
};
const createTabItem = (text: string, className?: string) => {
  const tabItem = document.createElement("div");

  className ? tabItem.classList.add("dp__tab_item", className) : tabItem.classList.add("dp__tab_item");
  tabItem.textContent = text;
  return tabItem;
};
const tabClickHandler = (event: Event, dates: [Date, Date], id:number) => {
  event.stopPropagation();
  //@ts-ignore
  date.value = [undefined, undefined];
  const tabItems = document.querySelectorAll(".dp__tab_item");
  Array.from(tabItems).forEach((item) => item.classList.remove("active"));
  (event.target as HTMLDivElement).classList.add("active");
  const tabs = document.querySelector(".dp__tabs");
  tabs?.classList.remove("not-active");
  dateFromTabs.value = dates;
};

const dateTabs = () => {
  if (datepicker.value) {
    const calendare = document.querySelector(".dp__calendar");
    if (calendare) {
      const tabs = createTabs();
      const monthTab = createTabItem("1 месяц", "active");
      const threeMonthTab = createTabItem("3 месяца");
      const yearTab = createTabItem("1 год");
      tabs.append(monthTab, threeMonthTab, yearTab);
      calendare.before(tabs);
      let date1 = [new Date(), new Date()];
      date1[0].setMonth(date1[1].getMonth() - 1);
      let date2 = [new Date(), new Date()];
      date2[0].setMonth(date2[1].getMonth() - 3);
      let date3 = [new Date(), new Date()];
      date3[0].setFullYear(date3[1].getFullYear() - 1);
       //@ts-ignore
      monthTab.addEventListener("click", (event) =>tabClickHandler(event, date1));
       //@ts-ignore
       threeMonthTab.addEventListener("click", (event) =>tabClickHandler(event, date2)); 
       //@ts-ignore
       yearTab.addEventListener("click", (event) =>tabClickHandler(event, date3));
    }
  }
};

const setPreview = () =>{
  if (datepicker.value) {
    const calendare = document.querySelector(".dp__calendar");
    const preview = document.createElement("div");
    preview.classList.add("dp__preview");
    preview.textContent = getDateRangePreview(date.value);
    calendare?.after(preview)
  }
}

watch(
  () => props.isOpen,
  (value) => {
    if (value) {
      datepicker.value?.openMenu();
      nextTick(dateTabs);
      nextTick(setPreview);

    }
  }
);

watch(date, (value) => {
  if(value[0] || value[1]) {
    const tabs = document.querySelector(".dp__tabs");
    tabs?.classList.add("not-active");
  }
}, {deep: true});
</script>

<style>

.dp__preview {
  @apply w-full text-center text-[17px] font-bold
}
.dp__tabs {
  @apply grid grid-cols-3 bg-black rounded-[12px] mt-[-10px] mb-[10px] mx-[-4px];
}

.dp__tab_item {
  @apply px-[22px] py-[12px]  text-[14px] rounded-[12px] font-bold flex justify-center items-center transition-all;
}

.dp__tab_item.active {
  @apply text-black bg-white;
}

.dp__tabs.not-active .dp__tab_item.active {
  @apply opacity-40;
}
.dp__instance_calendar {
  @apply w-[360px] max-w-[95vw];
}

.dp__calendar_header_item {
  @apply capitalize font-bold;
}

.dp__arrow_top {
  @apply hidden;
}

.dp__input,
.dp__input_wrap {
  @apply hidden;
}

.dp__range_between {
  @apply border-none;
}

.dp__cell_inner {
  @apply flex-grow;
}

.dp__calendar_item {
  @apply flex;
}

.dp__month_year_wrap {
  @apply justify-center gap-[5px];
}

.dp__month_year_select {
  @apply w-fit text-[18px] font-bold transition-all
  /* @apply justify-end */;
}

.dp__action_row {
  @apply flex-col gap-[25px] w-full;
}

.dp__action_buttons {
  @apply flex-col-reverse justify-center m-auto w-full max-w-[290px] gap-[7px] mt-[10px] mb-[30px];
}

.dp__action_button {
  @apply w-full bg-white h-[40px] text-[14px] font-bold rounded-[12px] text-center text-dark justify-center;
}

.dp__action_cancel {
  @apply opacity-30;
}

.dp__cell_offset {
  @apply pointer-events-none;
}
.dp__month_year_select {
  @apply pointer-events-none;
}

:root {
  /*General*/
  --dp-font-family: "SF-Pro-Display", sans-serif;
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
  --dp-menu-appear-transition-timing: cubic-bezier(0.4, 0, 1, 1);
  /*Timing on menu appear animation*/
  --dp-transition-timing: ease-out;
  /*Timing on slide animations*/
}

.dp__theme_dark {
  --dp-background-color: #2c2c2d;
  --dp-text-color: #fff;
  --dp-hover-color: #484848;
  --dp-hover-text-color: #fff;
  --dp-hover-icon-color: #959595;
  --dp-primary-color: #fff;
  --dp-primary-disabled-color: #fff;
  --dp-primary-text-color: #1c1c1c;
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
  --dp-range-between-dates-text-color: #1c1c1c;
  --dp-range-between-border-color: var(--dp-hover-color, #fff);
}
</style>
