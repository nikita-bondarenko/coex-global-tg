<template>
  <PageBox>
    <BlockBody>
      <div>
        <TextBlock v-if="isCardListEmpty" class="uppercase">
          <TextLight>У вас нет сохраненных кошельков</TextLight>
        </TextBlock>
        <template v-else>
          <TextBlock  class="uppercase">
          <TextLight>Сохранённые карты</TextLight>
        </TextBlock>
          <!-- <DynamicSelect  :options="walletOptions" :value="currentWallet" @select="onWalletSelect"></DynamicSelect> -->

        </template>
      </div>
    </BlockBody>
  </PageBox>
</template>

<script lang="ts" setup>
const userStore = useMyUserStore()
const { wallets } = storeToRefs(userStore)
const withdrawalMethodForBank = "На карту"

const isCardListEmpty = computed(() => wallets.value?.filter(wallet => wallets.value || wallet.withdrawal_method === withdrawalMethodForBank)?.length === 0)

</script>

<style></style>