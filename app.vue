<template>
  <NuxtLayout>
    <NuxtPage></NuxtPage>
  </NuxtLayout>
</template>
<script setup lang="ts">
const ratesStore = useMyRatesStore()
const exchangeStore = useMyExchangeStore()
const storyStore = useMyStoryStore()
const rates = await useRates()
 ratesStore.initCountryCityState(rates)
 exchangeStore.initCountryCityState(rates)
 storyStore.initCountryCityState(rates)

    //@ts-ignore
    Telegram?.WebApp?.expand();


</script>
<style>

</style>
