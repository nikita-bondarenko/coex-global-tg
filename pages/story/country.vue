<template>
  <PageBox>
    <DynamicSelectCountry :options="countriesOptions" :value="currentCountryOption" @select="onSelect">
    </DynamicSelectCountry>
  </PageBox>
</template>

<script lang="ts" setup>
const store = useMyStoryStore()
const { countries, selectedCountry, selectedCity, ratesData } = storeToRefs(store)

const allOption = {
  name: 'Все страны',
  icon: ''
}
const countriesOptions = countries.value.map(country => ({ name: country.name, icon: countryIcons.find(icon => icon.countryName === country.name)?.iconUrl || '' }))

countriesOptions.unshift(allOption)

const router = useRouter()

const currentCountryOption = computed(() => countriesOptions.find(option => option.name === selectedCountry.value?.name))


const onSelect = (name: string) => {
  if (name === 'Все страны') {
      selectedCountry.value = null
    } else {
      store.setCountry(name)
    }
    selectedCity.value = null
    router.go(-1)

  }

</script>

<style></style>