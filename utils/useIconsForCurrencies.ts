export type CurrencyIconRef = {
  iconUrl: string,
  currencyName: string
}

export type CurrencyWithIcon = 
  {
    name: string;
    ask: number;
    bid: number;
    crypto?: boolean | undefined;
    iconUrl?: string
}




export default [
  {
    currencyName: 'RUB',
    iconUrl: '/img/svg/rub.svg',
  },
  {
    currencyName: 'EUR',
    iconUrl: '/img/svg/eur.svg'
  },
  {
    currencyName: 'USD',
    iconUrl: '/img/svg/usd.svg'
  },
  {
    currencyName: 'AED',
    iconUrl: '/img/svg/aed.svg'
  },
  {
    currencyName: 'USDT',
    iconUrl: '/img/svg/usdt.svg'
  }
] as CurrencyIconRef[]