<template>
  <DynamicSelect :options="countries" :value="currentCountryOption" @select="onSelect"></DynamicSelect>
</template>

<script lang="ts" setup>
const store = useMyRatesStore()
const { countries, selectedCountry, ratesData } = storeToRefs(store)
const currentCountryOption = computed(() => ({ name: selectedCountry.value?.name || '' }))
const onSelect = (name: string) => {
  store.setCountry(name)
  const selectedCountry = ratesData.value.find(country => country.name === name)
  if (selectedCountry)
    store.setCity(selectedCountry.cities[0].name)
}
</script>

<style></style>