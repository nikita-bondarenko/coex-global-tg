

export type Rates = Country[]

export type Country = {
  name: string
  cities: City[],
  weight: number
}

export type City = {
  name: string,
  currencies: Currency[],
  short: string,
  country?: string,
  weight: number

}

export type Currency = {
  name: string,
  ask: number,
  bid: number,
  crypto?: boolean
}

type FetchedCity = {
  "id": number,
  "weight": number,
  "country_weight": string
  "country": string,
  "city": string,
  "city_short": string
}

export type FetchedCurrency = {

  "weight": number,
  "city": string,
  "title_from": string,
  "title_to": string,
  "exchange_buy": number,
  "exchange_sell": number

}

const usdt = {
  name: 'USDT',
  ask: 1,
  bid: 1,
  crypto: true
}

export default async () => {
  const fetchedCities: FetchedCity[] = await $fetch(BASE_URL + 'cities/')
  let countries = [] as Country[]
  fetchedCities.forEach(city => {
    if (countries.every(item => item.name !== city.country)) {
      const country: Country = { name: city.country, cities: [], weight: Number(city?.country_weight) }
      return countries.push(country)
    }
  })

  const fetchedCurrencies: FetchedCurrency[] = await $fetch(BASE_URL + 'exchange-rates/')
  const citiesWithCurrencies: City[] = await Promise.all(fetchedCities.map(async city => {
   const currentCurrencies: FetchedCurrency[] = []
   fetchedCurrencies.forEach(cur => {
    if (city.city === cur.city) {
      currentCurrencies.push(cur)
    }
   })
    const currencies: Currency[] = currentCurrencies.sort((a, b) => a.weight > b.weight ? 1 : -1).map(currency => ({ name: currency.title_to, ask: currency.exchange_sell, bid: currency.exchange_buy }))
    currencies.push(usdt)
    return {
      country: city.country,
      name: city.city,
      short: city.city_short, currencies,
      weight: city.weight
    } as City
  }))
  const countriesWithCities = countries.sort((a, b) => a.weight > b.weight ? 1 : -1).map(country => {
    const citiesInCountry = [] as City[]
    citiesWithCurrencies.sort((a, b) => a.weight > b.weight ? 1 : -1).forEach(city => {
      if (country.name === city.country && city.currencies.length > 1) {
        citiesInCountry.push(city)
      }
    })
    return { ...country, cities: citiesInCountry }
  }).filter(country => country.cities.length !== 0)

  countriesWithCities.forEach((country,index) => {
    if (country.name === 'Россия') {
      const cities = country.cities

      const deleteCity = (name: string) => {
        const city = cities.find(city => city.name === name)
        if (!city) return
        const index = cities.indexOf(city)
        cities.splice(index,1)
        return city
      }

      const moscow =deleteCity('Москва')
      const piter = deleteCity('Санкт-Петербург')
      const sortedCities = cities.sort((a, b) => a.name > b.name ? 1 : -1)
      if (piter) {
        sortedCities.unshift(piter)
      }
      if (moscow) {
        sortedCities.unshift(moscow)
      }
      countriesWithCities[index].cities = sortedCities
    }
  })
console.log(countriesWithCities)
  return countriesWithCities
}
