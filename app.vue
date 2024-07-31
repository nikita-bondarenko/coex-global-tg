<template>
  <NuxtLayout>
    <NuxtPage></NuxtPage>
  </NuxtLayout>
</template>
<script setup lang="ts">
import type { BalanceAndLink, Transaction, Wallet } from './stores/user';
const userDataStr = useState('user')?.value as string
const userData = JSON.parse(JSON.parse(userDataStr))
console.log("userId", userData.id)
const ratesStore = useMyRatesStore()
const exchangeStore = useMyExchangeStore()
const storyStore = useMyStoryStore()
const userStore = useMyUserStore()
const referralStore = useMyRefferalStore()
userStore.setUserId(userData?.id)

const getExcahngeData = async () => {
  const rates = await useRates()
  ratesStore.initCountryCityState(rates)
  exchangeStore.initCountryCityState(rates)
  storyStore.initCountryCityState(rates)
}
getExcahngeData()
referralStore.getNetworks()

onMounted(() => {
  
  //@ts-ignore
  Telegram?.WebApp?.expand();
  // getExcahngeData()
  //@ts-ignore
  // const userId = process.env.NODE_ENV === 'production' ? window?.Telegram?.WebApp?.initDataUnsafe?.user?.id : 464552386 
  setInterval(getExcahngeData, 60000)
})

</script>
<style></style>
