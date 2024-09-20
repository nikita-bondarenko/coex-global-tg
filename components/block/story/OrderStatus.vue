<template>
  <div class="flex items-center gap-[5px]">
    <span class="rounded-full w-[10px] h-[10px] block" :style="{'background-color':currentStatus?.color }"></span>
    <TextLight>
      {{ currentStatus?.text }}
    </TextLight>
  </div>
</template>

<script lang="ts" setup>
import type { OrderStatusType } from "~/pages/story/index.vue";

const props = defineProps<{ statusType: OrderStatusType }>();

type Status = {
  color: string;
  text: string;
  slug: string;
};

const statusesArr = [
  {
    color: "#F00",
    text: "Отменена",
    slug: "Отменена",
  },
  {
    color: "#FFE500",
    text: "В работе",
    slug: "Новая",
  },
  {
    color: "#14FF00",
    text: "Закрыта",
    slug: "Проведена",
  },
];

const currentStatus = computed(() =>
  statusesArr.find((status) => status.slug === props.statusType)
);
</script>

<style></style>
