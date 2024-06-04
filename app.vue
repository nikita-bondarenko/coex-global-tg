<template>
  <NuxtLayout>
    <NuxtPage></NuxtPage>
  </NuxtLayout>
</template>
<script setup lang="ts">
const store = useMyRatesStore()
await store.initCountryCityState()
    //@ts-ignore
    // Telegram?.WebApp?.expand();


</script>
<style>

</style>
