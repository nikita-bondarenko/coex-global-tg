<template>
  <BlockBody>
    <BlockStorySelectorBody>
      <ButtonStorySelect v-for="(item, index) in selectorDataArr" :key="item.selectLabel"
        v-bind="{ ...item, isLastChild: index === selectorDataArr.length - 1 }">
      </ButtonStorySelect>
    </BlockStorySelectorBody>
    <BlockStoryOrderInfo v-for="order in orders" :key="order.id" v-bind="order"></BlockStoryOrderInfo>
  </BlockBody>
  <ModalStoryEmpty :is-open="false"></ModalStoryEmpty>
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
    selectValue: selectedCity.value?.name || '',
    linkUrl: '/city'
  }
]

const orders = useOrdersPerTime()

</script>

<style></style>