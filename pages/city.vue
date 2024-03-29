<template>
  <Select :options="cities || []" :value="currentCityOption" @select="onSelect"></Select>
</template>

<script lang="ts" setup>
const store = useMyRatesStore()
const { cities, selectedCity } = storeToRefs(store)
const currentCityOption = computed(() => ({name: selectedCity.value?.name || ''}))
const onSelect = (name:string) => {
  store.setCity(name)
}
</script>

<style></style>