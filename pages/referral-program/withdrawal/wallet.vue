<template>
  <PageBox>
    <BlockBody>
      <div>
        <TextBlock v-if="isWalletsListEmpty" class="uppercase">
          <TextLight>У вас нет сохраненных кошельков</TextLight>
        </TextBlock>
        <DynamicSelect v-else :options="walletOptions" :value="currentWallet" @select="onWalletSelect"></DynamicSelect>
      </div>
      <div>
        <TextBlock class="uppercase">
          <TextLight>Кошелёк</TextLight>
        </TextBlock>
        <DynamicWalletInput :placeholder="'Номер кошелька'" :value="newWallet" @input="value => newWallet = value">
        </DynamicWalletInput>
      </div>
      <DynamicWalletCheckbox :value="saveNewWallet" @input="value => saveNewWallet = value">Сохранить кошелёк
      </DynamicWalletCheckbox>
      <ButtonMain @click="onSubmit" :class="{ 'disabled': newWallet.trim().length < 4 }">Добавить кошелёк</ButtonMain>
    </BlockBody>
  </PageBox>
</template>

<script lang="ts" setup>
const referralStore = useMyReferralStore()
const { currentWallet, saveNewWallet, withdrawalMethodForWallet } = storeToRefs(referralStore)
const userStore = useMyUserStore()
const { wallets } = storeToRefs(userStore)
const isWalletsListEmpty = computed(() => wallets.value?.filter(wallet => wallets.value || wallet.withdrawal_method === withdrawalMethodForWallet.value)?.length === 0)
const walletOptions = computed(() => wallets.value?.filter(wallet => wallet.withdrawal_method === withdrawalMethodForWallet.value).map(wallet => ({ name: wallet.wallet })) || [])
const onWalletSelect = (name: string) => {
    currentWallet.value = {name}
}
const router = useRouter()
const newWallet = ref('')
const onSubmit = () => {
  currentWallet.value = { name: newWallet.value }
  router.go(-1)
}
</script>

<style></style>