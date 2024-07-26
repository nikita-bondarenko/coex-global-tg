<template>
  <NuxtLayout>
    <NuxtPage></NuxtPage>
  </NuxtLayout>
</template>
<script setup lang="ts">
const ratesStore = useMyRatesStore()
const exchangeStore = useMyExchangeStore()
const storyStore = useMyStoryStore()
const userStore = useMyUserStore()

userStore.setUserId(1)

const getData = async () => {
  const rates = await useRates()
  ratesStore.initCountryCityState(rates)
  exchangeStore.initCountryCityState(rates)
  storyStore.initCountryCityState(rates)
}
getData()
onMounted(() => {
  // const userId = 464552386

  //@ts-ignore
  const userId = process.env.NODE_ENV === 'production' ? window?.Telegram?.WebApp?.initDataUnsafe?.user?.id : 464552386
  userStore.setUserId(userId)

  setInterval(async () => {
    getData()
  }, 60000)
  //@ts-ignore
  Telegram?.WebApp?.expand();

})


</script>
<style></style>
