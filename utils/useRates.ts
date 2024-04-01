

export type Rates = Country[]

export type Country = {
  name: string
  cities: City[]
}

export type City = {
  name: string,
  currencies: Currency[]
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
    name: 'ОАЭ',
    cities: [
      {
        name: 'Дубай',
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
  }
]

export default () => {
  return rates
}
