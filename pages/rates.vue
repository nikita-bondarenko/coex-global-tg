<template>
<PageBox>  
  <BlockRateSelect>
    <ButtonRateSelectCountry :icon-url="countryIconUrl">{{ countryName }}</ButtonRateSelectCountry>
    <ButtonRateSelectCity>{{ cityName }}</ButtonRateSelectCity>
  </BlockRateSelect>
  <BlockRateCurrencies>
    <BlockRateCurrency v-for="currency in currenciesWithIcons" :key="currency.name" :currency="currency">
    </BlockRateCurrency>

  </BlockRateCurrencies>
  <ButtonMain to="/order">Начать обмен</ButtonMain>
</PageBox>  

</template>

<script lang="ts" setup>

const store = useMyRatesStore()
const { selectedCountry, selectedCity, currenciesWithIcons } =  storeToRefs(store)
const countryIconUrl = computed(() => countryIcons.find(icon => icon.countryName === selectedCountry.value?.name)?.iconUrl)
const countryName = computed(() => selectedCountry.value?.name)
const cityName = computed(() => selectedCity.value?.name)

</script>

<style></style>