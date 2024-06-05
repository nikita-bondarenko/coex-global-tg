<template>
<PageBox>  
  <DynamicSelectCountry  :options="countriesOptions" :value="currentCountryOption" @select="onSelect"></DynamicSelectCountry>
</PageBox>
</template>

<script lang="ts" setup>
const store = useMyExchangeStore()
const { countries, selectedCountry, ratesData } = storeToRefs(store)

const countriesOptions = computed(( ) => countries.value.map(country => ({name: country.name, icon: countryIcons.find(icon => icon.countryName === country.name)?.iconUrl || ''})))
const router = useRouter()

const currentCountryOption = computed(() => countriesOptions.value.find(option => option.name === selectedCountry.value?.name))
const onSelect = (name: string) => {
  store.setCountry(name)
  const selectedCountry = ratesData.value.find(country => country.name === name)
  if (selectedCountry)
    store.setCity(selectedCountry.cities[0].name)


    router.go(-1)
   
}


</script>

<style></style>