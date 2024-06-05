<template>
<PageBox>  
  <DynamicSelect :options="citiesOptions || []" :value="currentCityOption" @select="onSelect"></DynamicSelect>
  </PageBox>
</template>

<script lang="ts" setup>

const store = useMyStoryStore()
const { cities, selectedCity } = storeToRefs(store)
const allOption = {
  name: 'Все',
}
const citiesOptions = cities.value?.map(city => ({name: city.name}))
citiesOptions?.unshift(allOption)
const currentCityOption = computed(() => ({name: selectedCity.value?.name || ''}))
const onSelect = (name:string) => {
  if (name === 'Все') {
    selectedCity.value = null
  } else {
    store.setCity(name)

  }

}
</script>

<style></style>