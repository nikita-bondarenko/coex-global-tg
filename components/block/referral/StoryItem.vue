<template>
  <div>
    <TextBlock class="flex justify-between ">
      <div class=" flex gap-[10px]">
        <TextLight class="capitalize">
          {{ date.format('dddd') }}
        </TextLight>
        <TextLight >
          {{ date.format('DD.MM.YYYY') }}
        </TextLight>
        <TextLight >
          {{ date.format('hh.mm') }}
        </TextLight>
      </div>
      <TextLight>{{ transaction.username }}</TextLight>
    </TextBlock>
    <BlockCommon >
      <TextBlock class="flex justify-between items-center">
        <TextNormal class="max-w-[calc(100%-100px)]">{{ transaction.title }}</TextNormal>
        <TextNormal>{{ cutLongPrice(transaction.price) }}</TextNormal>
      </TextBlock>
    </BlockCommon>
  </div>
</template>

<script lang="ts" setup>
import 'dayjs/locale/ru'
import dayjs from "dayjs"
const props = defineProps<{ transaction: Transaction }>()
const date = dayjs(props.transaction.created_at).locale('ru')
const cutLongPrice = (str:string) => {
const doteIndex = str.indexOf('.')
return str.slice(0,doteIndex+4)
}
</script>

<style></style>