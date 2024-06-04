<template>
  <PageBox>  
  <BlockBody>
    <BlockStorySelectorBody>
      
      <ButtonStorySelect v-for="(item, index) in selectorDataArr" :key="item.selectLabel"
        v-bind="{ ...item, isLastChild: index === selectorDataArr.length - 1 }">
      </ButtonStorySelect>
    </BlockStorySelectorBody>
    <TextBlock class="uppercase" v-if="isFilteredStoryEmpty">
        <TextLight>Ничего не найдено</TextLight>
      </TextBlock>
    <BlockStoryOrderInfo v-else v-for="(order, index) in filteredStory" :key="index" v-bind="order"></BlockStoryOrderInfo>
  </BlockBody>
  <ModalStoryEmpty :is-open="isStoryEmty"></ModalStoryEmpty>
</PageBox>  
</template>
<script lang="ts" setup>
const store = useMyRatesStore()
const { selectedCity, selectedCountry, currentStoryCurrency, currentStoryTime, selectedStoryCurrency } = storeToRefs(store)

watch(() => selectedCity.value, (value) => {
  if (value?.currencies.every(currency => currency.name !== selectedStoryCurrency.value?.name)) {
    selectedStoryCurrency.value = value?.currencies[0]
  }
}, { deep: true, immediate: true })
const selectorDataArr: StorySelectProps[] = [
  {
    selectLabel: 'Время',
    selectValue: currentStoryTime.value?.short,
    linkUrl: '/story/time'
  },
  {
    selectLabel: 'Валюта',
    selectValue: currentStoryCurrency.value?.name || '',
    linkUrl: '/story/currency'
  },
  {
    selectLabel: 'Страна',
    selectValue: selectedCountry.value?.name || '',
    linkUrl: '/country'
  },
  {
    selectLabel: 'Город',
    selectValue: selectedCity.value?.short || '',
    linkUrl: '/city'
  }
]

const orders = useOrdersPerTime()
export type OrderInfo = {
  "id": number,
  "created_at": string,
  "amount_give": number,
  "currency_give": string,
  "amount_receive": number,
  "currency_receive": string,
  "country": string,
  "city": string
}
//@ts-ignore
const userId = window?.Telegram?.WebApp?.initDataUnsafe?.user?.id
const orderStory: OrderInfo[] = await $fetch(BASE_URL + 'history-prefill/', {
  method: "POST",
  body: {
    user_id: userId
  }
})
console.log('orderStory', orderStory)
const isStoryEmty =!orderStory || orderStory.length === 0

const filteredStory = orderStory.filter(order => (order.currency_give === currentStoryCurrency?.value?.name || order.currency_receive === currentStoryCurrency?.value?.name) && order.country === selectedCountry?.value?.name && order.city === selectedCity?.value?.name && order.created_at > currentStoryTime.value?.value)
console.log('filteredStory', filteredStory)
const isFilteredStoryEmpty = !filteredStory || filteredStory.length === 0
</script>

<style></style>