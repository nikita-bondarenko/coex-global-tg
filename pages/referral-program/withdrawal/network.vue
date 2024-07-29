<template>
  <PageBox>
    <DynamicSelect :options="networkOptions" :value="{ name: network?.network || '' }" @select="onSelect"></DynamicSelect>
  </PageBox>
</template>

<script lang="ts" setup>
import type { Option } from '~/components/dynamic/Select.vue';

const store = useMyRefferalStore()
const { networkList, network } = storeToRefs(store)
const networkOptions: Option[] = networkList.value?.map(item => ({ name: item.network })) || []
const onSelect = (name: string) => {
  const currentNetwork = networkList.value?.find(network => network.network === name)
  if (currentNetwork)
    network.value = currentNetwork
}
</script>

<style></style>