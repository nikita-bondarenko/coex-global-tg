<template>
  <NuxtLayout>
    <NuxtPage></NuxtPage>
  </NuxtLayout>
</template>
<script setup lang="ts">
import type { BalanceAndLink, Transaction, Wallet } from './stores/user';
const userId = useState('user-id')
console.log("userId", userId.value)
const ratesStore = useMyRatesStore()
const exchangeStore = useMyExchangeStore()
const storyStore = useMyStoryStore()
const userStore = useMyUserStore()
const referralStore = useMyRefferalStore()
const getExcahngeData = async () => {
  const rates = await useRates()
  ratesStore.initCountryCityState(rates)
  exchangeStore.initCountryCityState(rates)
  storyStore.initCountryCityState(rates)

}
onMounted(() => {
  //@ts-ignore
  Telegram?.WebApp?.expand();
  getExcahngeData()
  //@ts-ignore
  const userId = process.env.NODE_ENV === 'production' ? window?.Telegram?.WebApp?.initDataUnsafe?.user?.id : 464552386 
  userStore.setUserId(userId)
  setInterval(getExcahngeData, 60000)
  userStore.fetchData(userId)
  referralStore.getNetworks()
})

</script>
<style></style>
