import { defineStore } from 'pinia'
import type { Country, Rates } from '~/utils/useRates'
import type { StoryTimeOption } from '~/utils/useStoryTimeOptions'

export const useMyRatesStore = defineStore({
  id: 'myRatesStore',
  state: () => ({
    selectedCountry: null as Country | null,
    selectedCity: null as City | null,
    ratesData: [] as Rates,
    givenCurrencyAmount: 100,
    gotCurrencyAmount: 0,
    givenCurrency: null as Currency | null,
    gotCurrency: null as Currency | null,
    selectedStoryTime: null as StoryTimeOption | null,
    selectedStoryCurrency: null as Currency | null

  }),
  getters: {
    currenciesWithIcons: (state) => (state.selectedCity?.currencies.filter(currency => currency.name !== 'USDT').map(currency => ({ ...currency, iconUrl: useIconsForCurrencies.find(icon => icon.currencyName === currency.name)?.iconUrl }))),
    cities: (state) => state.selectedCountry?.cities.map(city => ({ name: city.name })),
    countries: (state) => state.ratesData.map(country => ({ name: country.name })),
    firstGivenCurrency: (state) => state.selectedCity?.currencies.find(currency => !!currency.ask && !!currency.crypto) || state.selectedCity?.currencies.find(currency => !!currency.ask),
    firstGotCurrency: (state) => state.selectedCity?.currencies.find(currency => {
      return (state.givenCurrency?.crypto !== currency.crypto) && !!currency.bid
    }),
    givenCurrencyOptions: (state) => state.selectedCity?.currencies.filter(currency => currency.ask).map(currency => ({ name: currency.name })),
    gotCurrencyOptions: (state) => state.selectedCity?.currencies.filter(currency => (currency.crypto !== state.givenCurrency?.crypto) && currency.bid).map(currency => ({ name: currency.name })),
    currentStoryTime: (state) => state.selectedStoryTime || useStoryTimeOptions()[0],
    currentStoryCurrency: (state) => state.selectedStoryCurrency || state.selectedCity?.currencies[0],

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
    initCountryCityState(rates: Rates) {
      const initCountry: Country = rates.find(item => item.name === "Россия") || rates[0]
      const initCity: City = initCountry.cities[0]
      this.ratesData = rates
      this.selectedCity = initCity
      this.selectedCountry = initCountry
    },
    updateCountryCityState(rates: Rates) {
      this.ratesData = rates
      if (this.selectedCountry) {
        this.setCountry(this.selectedCountry.name)
      }
      if (this.selectedCity) {
        this.setCity(this.selectedCity.name)
      }
    },
    setGivenCurrency(name: string) {
      const currentCurrency = this.selectedCity?.currencies.find(currency => currency.name === name)
      if (currentCurrency && currentCurrency.ask && this.gotCurrency?.bid) {
        this.givenCurrency = currentCurrency
      }
    },
    setGotCurrency(name: string) {
      const currentCurrency = this.selectedCity?.currencies.find(currency => currency.name === name)
      if (currentCurrency && currentCurrency.bid && this.givenCurrency?.ask) {
        this.gotCurrency = currentCurrency
      }

    }
  }
})
