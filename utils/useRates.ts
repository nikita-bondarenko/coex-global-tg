

export type Rates = Country[]

export type Country = {
  name: string
  cities: City[]
}

export type City = {
  name: string,
  currencies: Currency[],
  short: string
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

export default () => {
  return rates
}
