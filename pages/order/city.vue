<template>
<PageBox>  
  <DynamicSelect :options="cities || []" :value="currentCityOption" @select="onSelect"></DynamicSelect>
  </PageBox>
</template>

<script lang="ts" setup>

const store = useMyExchangeStore()
const { cities, selectedCity } = storeToRefs(store)
const currentCityOption = computed(() => ({name: selectedCity.value?.name || ''}))
const onSelect = (name:string) => {
  store.setCity(name)
}
</script>

<style></style>