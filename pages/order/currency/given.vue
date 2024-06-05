<template>
  <PageBox>  
  <DynamicSelect :options="givenCurrencyOptions || []" :value="currentCurrencyOption" @select="onSelect"></DynamicSelect>
  </PageBox>  
</template>

<script lang="ts" setup>
const store = useMyExchangeStore()
const { givenCurrencyOptions, givenCurrency } = storeToRefs(store)
const currentCurrencyOption = computed(() => ({ name: givenCurrency.value?.name || '' }))
const onSelect = (name: string) => {
  store.setGivenCurrency(name)
}
</script>

<style></style>