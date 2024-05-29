<template>
  <NuxtLayout>
    <NuxtPage></NuxtPage>
  </NuxtLayout>
</template>
<script setup lang="ts">
const store = useMyRatesStore()
store.initCountryCityState()

</script>
