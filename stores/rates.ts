import { defineStore } from 'pinia'
import type { Country } from '~/utils/useRates'

export const useMyRatesStore = defineStore({
  id: 'myRatesStore',
  state: () => ({
    selectedCountry: null as Country | null,
    selectedCity: null as City | null,
    ratesData: useRates()
  }),
  getters: {
    currenciesWithIcons: (state) => (state.selectedCity?.currencies.map(currency => ({ ...currency, iconUrl: useIconsForCurrencies.find(icon => icon.currencyName === currency.name)?.iconUrl }))),
    cities: (state) => state.selectedCountry?.cities.map(city => ({ name: city.name })),
    countries: (state) => state.ratesData.map(country => ({ name: country.name }))
  },
  actions: {
    setCity(cityName: string) {
      const currentCity = this.selectedCountry?.cities.find(city => city.name === cityName)
      if (currentCity)
        this.selectedCity = currentCity
    },
    setCountry(countryName: string) {
      const currentCountry = this.ratesData?.find(country => country.name === countryName)
      if (currentCountry)
        this.selectedCountry = currentCountry
    },
    initCountryCityState() {
      const initCountry: Country = useRates()[0]
      const initCity: City = initCountry.cities[0]
      this.selectedCity = initCity
      this.selectedCountry = initCountry
    }
  }
})
