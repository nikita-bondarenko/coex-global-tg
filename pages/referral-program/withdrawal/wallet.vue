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
const referralStore = useMyRefferalStore()
const { currentWallet, saveNewWallet } = storeToRefs(referralStore)
const userStore = useMyUserStore()
const { wallets } = storeToRefs(userStore)
const isWalletsListEmpty = computed(() => wallets.value?.filter(wallet => wallets.value || wallet.withdrawal_method === withdrawalMethodForCrypto)?.length === 0)
const withdrawalMethodForCrypto = "Крипта"
const walletOptions = computed(() => wallets.value?.filter(wallet => wallet.withdrawal_method === withdrawalMethodForCrypto).map(wallet => ({ name: wallet.wallet })) || [])
const onWalletSelect = (name: string) => {
  const currentOption = walletOptions.value.find(option => option.name === name)
  if (currentOption)
    currentWallet.value = currentOption
}
const router = useRouter()
const newWallet = ref('')
const onSubmit = () => {
  currentWallet.value = { name: newWallet.value }
  router.go(-1)
}
</script>

<style></style>