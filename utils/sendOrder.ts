

export default async (isGoingToSave: boolean = true) => {
  const store = useMyExchangeStore()
const { selectedCountry, selectedCity, givenCurrency, gotCurrency, givenCurrencyAmount, gotCurrencyAmount } = storeToRefs(store)
    const userStore = useMyUserStore()
    const { userId } = storeToRefs(userStore)
    if (userId.value && selectedCountry?.value?.name && selectedCity?.value?.name && givenCurrency?.value?.name && gotCurrency?.value?.name && givenCurrencyAmount?.value && gotCurrencyAmount?.value && givenCurrency?.value?.ask && gotCurrency?.value?.bid) {
      const res = await $fetch(BASE_URL + 'prefill/create/', {
        method: "POST",
        body: {
          "save_status": isGoingToSave,
          "user_id": userId.value,
          "country": selectedCountry?.value?.name,
          "city": selectedCity?.value?.name,
          "currency_give": givenCurrency?.value?.name,
          "currency_receive": gotCurrency?.value?.name,
          "amount_give": givenCurrencyAmount?.value,
          "amount_receive": gotCurrencyAmount?.value,
          "rate_give": givenCurrency?.value?.ask,
          "rate_receive": gotCurrency?.value?.bid,
        }
      })
    }
 
  
}
