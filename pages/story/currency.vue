<template>
  <PageBox>
    <DynamicSelect :options="options" :value="currentOption" @select="onSelect"></DynamicSelect>
  </PageBox>
</template>

<script lang="ts" setup>
import { storeToRefs } from 'pinia';
import type { FetchedCurrency } from '~/utils/useRates';

const store = useMyStoryStore()
const { selectedStoryCurrency, selectedCity, currentStoryCurrency } = storeToRefs(store)

const fetchedCurrencies: FetchedCurrency[] = await $fetch(BASE_URL + 'exchange-rates/')

const allOption = {
  name: 'Все валюты'
}
const options: { name: string }[] = []
fetchedCurrencies.forEach(currency => {
  if (options.every(option => option.name !== currency.title_to))
    options.push({ name: currency.title_to })
})
const deleteCurrency = (name: string) => {
  const currency = options.find(currency => currency.name === name)
  if (!currency) return
  const index = options.indexOf(currency)
  options.splice(index, 1)
  return currency
}
const rub = deleteCurrency('RUB')
const usd = deleteCurrency('USD')
usd && options.unshift(usd)
rub && options.unshift(rub)
options.unshift(allOption)
const currentOption = computed(() => ({ name: currentStoryCurrency.value?.name || '' }))
const onSelect = (name: string) => {
  if (name === 'Все валюты') {
    selectedStoryCurrency.value = null
  } else {
    const selectedCurrency = options?.find(currency => currency.name === name)
    //@ts-ignore
    selectedStoryCurrency.value = selectedCurrency
  }
}


</script>

<style></style>