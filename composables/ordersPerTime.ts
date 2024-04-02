export type OrderPerTime = {
  date: string,
  id: string,
  givenCurrencyInfo: string,
  gotCurrencyInfo: string,
  placeInfo: string
}

const orders: OrderPerTime[] = [
  {
    date: 'Вчера 20:02',
    id: '123',
    givenCurrencyInfo: '1000 BTC',
    gotCurrencyInfo: 'RUB',
    placeInfo: 'Россия, Санкт-Петербург'
  },
  {
    date: 'Вчера 20:02',
    id: '124',
    givenCurrencyInfo: '1000 BTC',
    gotCurrencyInfo: 'RUB',
    placeInfo: 'Россия, Санкт-Петербург'
  },
  {
    date: 'Вчера 20:02',
    id: '125',
    givenCurrencyInfo: '1000 BTC',
    gotCurrencyInfo: 'RUB',
    placeInfo: 'Россия, Санкт-Петербург'
  },
  {
    date: 'Вчера 20:02',
    id: '126',
    givenCurrencyInfo: '1000 BTC',
    gotCurrencyInfo: 'RUB',
    placeInfo: 'Россия, Санкт-Петербург'
  }
]

export const useOrdersPerTime = () => {
  return orders
}
