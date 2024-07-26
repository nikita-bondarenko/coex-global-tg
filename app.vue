<template>
  <NuxtLayout>
    <NuxtPage></NuxtPage>
  </NuxtLayout>
</template>
<script setup lang="ts">
//464552386
const ratesStore = useMyRatesStore()
const exchangeStore = useMyExchangeStore()
const storyStore = useMyStoryStore()
const userStore = useMyUserStore()
//@ts-ignore

const userId = process.env.NODE_ENV === 'production' ? window?.Telegram?.WebApp?.initDataUnsafe?.user?.id : 464552386
// const userId = 464552386
userStore.setUserId(userId)
const getData = async () => {
  const rates = await useRates()
  ratesStore.initCountryCityState(rates)
  exchangeStore.initCountryCityState(rates)
  storyStore.initCountryCityState(rates)
}
getData()
onMounted(() => {
  setInterval(async () => {
    getData()
  }, 60000)
  //@ts-ignore
  Telegram?.WebApp?.expand();

})


</script>
<style></style>
