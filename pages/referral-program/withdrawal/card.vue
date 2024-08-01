<template>
  <PageBox>
    <BlockBody>
      <div>
        <TextBlock v-if="isCardListEmpty" class="uppercase">
          <TextLight>У вас нет сохраненных кошельков</TextLight>
        </TextBlock>
        <template v-else>
          <TextBlock class="uppercase">
            <TextLight>Сохранённые карты</TextLight>
          </TextBlock>
          <DynamicSelectCard :options="cardOptions" :value="currentCard" @select="onCardSelect"></DynamicSelectCard>
        </template>
      </div>
      <div>
        <TextBlock class="uppercase">
          <TextLight>Добавить новую карту</TextLight>
        </TextBlock>
        <DynamicCardInput @input="value => newCardNumber = value"></DynamicCardInput>
      </div>
      <DynamicWalletCheckbox :value="saveNewCard" @input="value => saveNewCard = value">Сохранить карту
      </DynamicWalletCheckbox>
      <ButtonMain @click="onSubmit" :class="{ 'disabled': newCardNumber.trim().length < 16 }">Добавить карту
      </ButtonMain>
    </BlockBody>
  </PageBox>
</template>

<script lang="ts" setup>
import type { Option } from '~/components/dynamic/Select.vue';

const userStore = useMyUserStore()
const { wallets } = storeToRefs(userStore)
const referralStore = useMyReferralStore()
const { currentCard, saveNewCard, withdrawalMethodForBank } = storeToRefs(referralStore)
const isCardListEmpty = computed(() => wallets.value?.filter(wallet => wallets.value || wallet.withdrawal_method === withdrawalMethodForBank.value)?.length === 0)
const cardOptions = wallets.value?.filter(item => item.withdrawal_method === withdrawalMethodForBank.value).map(item => ({ name: item.wallet })) || []
const onCardSelect = (option: Option) => {
  currentCard.value = option
}
const router = useRouter()
const newCardNumber = ref('')
const onSubmit = () => {
  currentCard.value = { name: newCardNumber.value }
  router.go(-1)

}
</script>

<style></style>