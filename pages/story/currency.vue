<template>
  <PageBox>
    <DynamicSelect :options="options" :value="currentOption" @select="onSelect"></DynamicSelect>
  </PageBox>
</template>

<script lang="ts" setup>
import { storeToRefs } from 'pinia';

const store = useMyRatesStore()
const { selectedStoryCurrency, selectedCity, currentStoryCurrency } = storeToRefs(store)
const currencies = computed(() => selectedCity.value?.currencies || [])
const options = currencies.value?.map(city => ({ name: city.name }))
const currentOption = computed(() => ({ name: currentStoryCurrency.value?.name || '' }))
const onSelect = (name: string) => {
  const selectedCurrency = currencies.value?.find(time => time.name === name)
  if (selectedCurrency)
    selectedStoryCurrency.value = selectedCurrency
}
</script>

<style></style>