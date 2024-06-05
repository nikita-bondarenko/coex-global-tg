import type { City, Country } from "./useRates"

export type OrderInfoProps = {
   givenCurrency: {
    comment?:string,
    amount: number,
    name?: string
  },
  gotCurrency: {
    comment?:string,
    amount: number,
    name?: string
  },
  place: {
    country?: string,
    city?: string
  }
  orderId: number
}

export default () => {

  const currencyComents = useCommentsForCurrency()
const store = useMyExchangeStore()

const { selectedCountry, selectedCity, givenCurrency, gotCurrency, givenCurrencyAmount, gotCurrencyAmount } = storeToRefs(store)
const givenCurrencyComment = computed(() => currencyComents.find(comment => comment.crypto === givenCurrency?.value?.crypto)?.comment)
const gotCurrencyComment = computed(() => currencyComents.find(comment => comment.crypto === gotCurrency?.value?.crypto)?.comment)

const orderInfoProps: OrderInfoProps = {
  givenCurrency: {
    comment:givenCurrencyComment.value,
    amount: givenCurrencyAmount.value,
    name: givenCurrency.value?.name
  },
  gotCurrency: {
    comment:gotCurrencyComment.value,
    amount: gotCurrencyAmount.value,
    name: gotCurrency.value?.name
  },
  place: {
    country: selectedCountry.value?.name,
    city: selectedCity.value?.name
  },
  orderId: 12345
}
  return orderInfoProps
}
