<template>
  <PageBox>  
  <BlockBody>
    <BlockStorySelectorBody>
  
      <ButtonStorySelect :link-url="'/story/time'" :select-label="'Время'" :select-value="currentStoryTime?.short" :is-last-child="false">
      </ButtonStorySelect>
      <ButtonStorySelect :link-url="'/story/currency'" :select-label="'Валюта'" :select-value="currentStoryCurrency?.name || 'Все'" :is-last-child="false">
      </ButtonStorySelect>
      <ButtonStorySelect :link-url="'/story/country'" :select-label="'Страна'" :select-value="selectedCountry?.name || 'Все'" :is-last-child="false">
      </ButtonStorySelect>
      <ButtonStorySelect v-if="selectedCountry"  :link-url="'/story/city'" :select-label="'Город'" :select-value="selectedCity?.name || 'Все'" :is-last-child="true">
      </ButtonStorySelect>
    </BlockStorySelectorBody>
    <TextBlock class="uppercase" v-if="isFilteredStoryEmpty">
        <TextLight>Ничего не найдено</TextLight>
      </TextBlock>
    <BlockStoryOrderInfo v-else v-for="(order, index) in filteredStory" :key="index" v-bind="order"></BlockStoryOrderInfo>
  </BlockBody>
  <ModalStoryEmpty  :is-open="isStoryEmty"></ModalStoryEmpty>
</PageBox>  
</template>
<script lang="ts" setup>
const store = useMyStoryStore()
const { selectedCity, selectedCountry, currentStoryCurrency, currentStoryTime, selectedStoryCurrency } = storeToRefs(store)

watch(() => selectedCity.value, (value) => {
  if (value?.currencies.every(currency => currency.name !== selectedStoryCurrency.value?.name)) {
    selectedStoryCurrency.value = null
  }
}, { deep: true, immediate: true })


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
const isStoryEmty =!orderStory || orderStory.length === 0
let filteredStory = orderStory

if (currentStoryCurrency?.value) {
  filteredStory = filteredStory.filter(order => order.currency_give === currentStoryCurrency?.value?.name || order.currency_receive === currentStoryCurrency?.value?.name)
}
console.log('currentStoryCurrency',filteredStory, orderStory)

if (selectedCountry.value) {
  filteredStory = filteredStory.filter(order => order.country === selectedCountry?.value?.name)
}
console.log('selectedCountry',filteredStory, orderStory)

if (selectedCity.value) {
  filteredStory = filteredStory.filter(order => order.city === selectedCity?.value?.name)
}
console.log('selectedCity',filteredStory, orderStory)
if (currentStoryTime.value) {
  filteredStory = filteredStory.filter(order => order.created_at > currentStoryTime.value?.value)

}
console.log(filteredStory, currentStoryTime.value?.value)

const isFilteredStoryEmpty = !filteredStory || filteredStory.length === 0
</script>

<style></style>