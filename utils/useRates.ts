

export type Rates = Country[]

export type Country = {
  name: string
  cities: City[]
}

export type City = {
  name: string,
  currencies: Currency[],
  short: string,
  country?: string
}

export type Currency = {
  name: string,
  ask: number,
  bid: number,
  crypto?: boolean
}

const rates: Rates = [
  {
    name: 'Россия',
    cities: [
      {
        name: 'Москва',
        short: 'МСК',
        currencies: [
          {
            name: 'RUB',
            ask: 80,
            bid: 70
          },
          {
            name: 'USD',
            ask: 1,
            bid: 1
          },
          {
            name: 'EUR',
            ask: 0.9,
            bid: 0.8
          },
          {
            name: 'USDT',
            ask: 1,
            bid: 1,
            crypto: true
          },
          {
            name: 'AED',
            ask: 4,
            bid: 3.5
          },
        ]
      },
      {
        name: 'Новосибирск',
        short: 'НСБ',
        currencies: [
          {
            name: 'RUB',
            ask: 95,
            bid: 94
          },
          {
            name: 'USD',
            ask: 1,
            bid: 1
          },
          {
            name: 'EUR',
            ask: 0.9,
            bid: 0.8
          },
          {
            name: 'USDT',
            ask: 1,
            bid: 1,
            crypto: true
          },
          {
            name: 'AED',
            ask: 4,
            bid: 3.5
          },
        ]
      },
      {
        name: 'Санкт-Петербург',
        short: 'СПБ',
        currencies: [
          {
            name: 'RUB',
            ask: 95,
            bid: 94
          },
          {
            name: 'USD',
            ask: 1,
            bid: 1
          },
          {
            name: 'EUR',
            ask: 0.9,
            bid: 0.8
          },
          {
            name: 'USDT',
            ask: 1,
            bid: 1,
            crypto: true
          },
          {
            name: 'AED',
            ask: 4,
            bid: 3.5
          },
        ]
      },
      {
        name: 'Воронеж',
        short: 'ВРН',
        currencies: [
          {
            name: 'RUB',
            ask: 95,
            bid: 94
          },
          {
            name: 'USD',
            ask: 1,
            bid: 1
          },
          {
            name: 'EUR',
            ask: 0.9,
            bid: 0.8
          },
          {
            name: 'USDT',
            ask: 1,
            bid: 1,
            crypto: true
          },
          {
            name: 'AED',
            ask: 4,
            bid: 3.5
          },
        ]
      }
    ]
  },
  {
    name: 'Турция',
    cities: [
      {
        name: 'Стамбул',
        short: 'СТМ',
        currencies: [
          {
            name: 'RUB',
            ask: 95,
            bid: 94
          },
          {
            name: 'USD',
            ask: 1,
            bid: 1
          },
          {
            name: 'EUR',
            ask: 0.9,
            bid: 0.8
          },
          {
            name: 'USDT',
            ask: 1,
            bid: 1,
            crypto: true,
          },
          {
            name: 'AED',
            ask: 4,
            bid: 3.5
          },
        ]
      },
      {
        name: 'Анталия',
        short: 'АНТ',
        currencies: [
          {
            name: 'RUB',
            ask: 95,
            bid: 94
          },
          {
            name: 'USD',
            ask: 1,
            bid: 1
          },
          {
            name: 'EUR',
            ask: 0.9,
            bid: 0.8
          },
          {
            name: 'USDT',
            ask: 1,
            bid: 1,
            crypto: true
          },
          {
            name: 'AED',
            ask: 4,
            bid: 3.5
          },
        ]
      },
      {
        name: 'Аланья',
        short: 'АЛН',
        currencies: [
          {
            name: 'RUB',
            ask: 95,
            bid: 94
          },
          {
            name: 'USD',
            ask: 1,
            bid: 1
          },
          {
            name: 'EUR',
            ask: 0.9,
            bid: 0.8
          },
          {
            name: 'USDT',
            ask: 1,
            bid: 1,
            crypto: true
          },
          {
            name: 'AED',
            ask: 4,
            bid: 3.5
          },
        ]
      }
    ]
  },

  {
    name: 'Грузия',
    cities: [
      {
        name: 'Тбилиси',
        short: 'ДБ',
        currencies: [

          {
            name: 'USD',
            ask: 1,
            bid: 1
          },
          {
            name: 'EUR',
            ask: 0.9,
            bid: 0.8
          },
          {
            name: 'USDT',
            ask: 1,
            bid: 1,
            crypto: true
          },
          {
            name: 'AED',
            ask: 4,
            bid: 3.5
          },
        ]
      },

    ]
  },
  {
    name: 'Индонезия',
    cities: [
      {
        name: 'Бали',
        short: 'ДБ',
        currencies: [

          {
            name: 'USD',
            ask: 1,
            bid: 1
          },
          {
            name: 'EUR',
            ask: 0.9,
            bid: 0.8
          },
          {
            name: 'USDT',
            ask: 1,
            bid: 1,
            crypto: true
          },
          {
            name: 'AED',
            ask: 4,
            bid: 3.5
          },
        ]
      },

    ]
  },
  {
    name: 'Армения',
    cities: [
      {
        name: 'Ереван',
        short: 'ДБ',
        currencies: [

          {
            name: 'USD',
            ask: 1,
            bid: 1
          },
          {
            name: 'EUR',
            ask: 0.9,
            bid: 0.8
          },
          {
            name: 'USDT',
            ask: 1,
            bid: 1,
            crypto: true
          },
          {
            name: 'AED',
            ask: 4,
            bid: 3.5
          },
        ]
      },

    ]
  },
  {
    name: 'Кипр',
    cities: [
      {
        name: 'Никосия',
        short: 'ДБ',
        currencies: [

          {
            name: 'USD',
            ask: 1,
            bid: 1
          },
          {
            name: 'EUR',
            ask: 0.9,
            bid: 0.8
          },
          {
            name: 'USDT',
            ask: 1,
            bid: 1,
            crypto: true
          },
          {
            name: 'AED',
            ask: 4,
            bid: 3.5
          },
        ]
      },

    ]
  },
  {
    name: 'ОАЭ',
    cities: [
      {
        name: 'Дубай',
        short: 'ДБ',
        currencies: [

          {
            name: 'USD',
            ask: 1,
            bid: 1
          },
          {
            name: 'EUR',
            ask: 0.9,
            bid: 0.8
          },
          {
            name: 'USDT',
            ask: 1,
            bid: 1,
            crypto: true
          },
          {
            name: 'AED',
            ask: 4,
            bid: 3.5
          },
        ]
      },

    ]
  },
]
type FetchedCity = {
  "id": number,
  "weight": number,
  "country": string,
  "city": string,
  "city_short": string

}

type FetchedCurrency = {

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
      const country: Country = { name: city.country, cities: [] }
      return countries.push(country)
    }
  })
  const citiesWithCurrencies: City[] = await Promise.all(fetchedCities.map(async city => {
    const fetchedCurrencies: FetchedCurrency[] = await $fetch(BASE_URL + 'exchange-rates/city/', {
      method: "POST",
      body: {
        "city": city.city
      }
    })
    const currencies: Currency[] = fetchedCurrencies.map(currency => ({ name: currency.title_to, ask: currency.exchange_buy, bid: currency.exchange_sell }))
    currencies.push(usdt)
    return {
      country: city.country,
      name: city.city,
      short: city.city_short, currencies
    } as City
  }))
  const countriesWithCities = countries.map(country => {
    const citiesInCountry = [] as City[]
    citiesWithCurrencies.forEach(city => {
      if (country.name === city.country && city.currencies.length > 1) {
        citiesInCountry.push(city)
      }
    })
    return { ...country, cities: citiesInCountry }
  }).filter(country => country.cities.length !== 0)

  // console.log(countriesWithCities)
  return countriesWithCities
}
