<template>
  <PageBox>  
  <DynamicSelect :options="gotCurrencyOptions || []" :value="currentCurrencyOption" @select="onSelect"></DynamicSelect>
  </PageBox>  
</template>

<script lang="ts" setup>
import { watch } from 'vue';

const store = useMyExchangeStore()
const { gotCurrencyOptions, gotCurrency, selectedCity, givenCurrency } = storeToRefs(store)
const currentCurrencyOption = computed(() => ({ name: gotCurrency.value?.name || '' }))
const onSelect = (name: string) => {
  store.setGotCurrency(name)
}

</script>

<style></style>