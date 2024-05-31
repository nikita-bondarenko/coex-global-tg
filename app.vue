<template>
  <NuxtLayout>
    <NuxtPage></NuxtPage>
  </NuxtLayout>
</template>
<script setup lang="ts">
const store = useMyRatesStore()
await store.initCountryCityState()
  //@ts-ignore
  console.log(Telegram.WebApp.isExpanded)
    //@ts-ignore
    Telegram.WebApp.expand();
</script>
