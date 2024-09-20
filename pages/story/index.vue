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
  <ModalInfo  title="Вы ещё не провели ни одного обмена" subtitle="Хотите начать обмен?" @cancel="cancelHandler" @confirm="confirmHandler" cancel-url="/" ok-url="/order" :is-open="isStoryEmty"></ModalInfo>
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
export type OrderStatusType = "Проведена" | "Отменена" | "Новая"
export type OrderInfo = {
  "id": number,
  "created_at": string,
  "amount_give": number,
  "currency_give": string,
  "amount_receive": number,
  "currency_receive": string,
  "country": string,
  "city": string,
  "status_app": OrderStatusType
}
const userStore = useMyUserStore()
const {userId} = storeToRefs(userStore)
const orderStory: OrderInfo[] = await $fetch(BASE_URL + 'history-prefill/', {
  method: "POST",
  body: {
    user_id: userId.value
  }
})
const isStoryEmty =!orderStory || orderStory.length === 0
let filteredStory = orderStory

if (currentStoryCurrency?.value) {
  filteredStory = filteredStory.filter(order => order.currency_give === currentStoryCurrency?.value?.name || order.currency_receive === currentStoryCurrency?.value?.name)
}

if (selectedCountry.value) {
  filteredStory = filteredStory.filter(order => order.country === selectedCountry?.value?.name)
}

if (selectedCity.value) {
  filteredStory = filteredStory.filter(order => order.city === selectedCity?.value?.name)
}
if (currentStoryTime.value) {
  filteredStory = filteredStory.filter(order => order.created_at > currentStoryTime.value?.value)

}
filteredStory = filteredStory.sort((a,b) => a.created_at >b.created_at ? -1 : 1 )
const isFilteredStoryEmpty = !filteredStory || filteredStory.length === 0
const cancelHandler = () => {
  navigateTo('/')
}
const confirmHandler = () => {
  navigateTo('/order')
}
</script>

<style></style>