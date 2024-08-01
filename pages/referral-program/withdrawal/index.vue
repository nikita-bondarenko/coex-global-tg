<template>
  <PageBox>
    <BlockBody>
      <div>
        <TextBlock class="uppercase">
          <TextLight>Способ вывода</TextLight>
        </TextBlock>
        <ButtonOption :class="{ 'pointer-events-none': currentWithdrawalType?.name === option.name }"
          @click.prevent="onSelect(option.name)" v-for="(option, index) in withdrawalOptions" :key="option.name"
          :is-first-item="index === 0" :is-last-item="index === withdrawalOptions.length - 1"
          :is-current="currentWithdrawalType?.name === option.name">
          {{ option.name }}
        </ButtonOption>
      </div>
      <template v-if="isWithdrawalThroughBank">
        <div>
          <TextBlock class="uppercase">
            <TextLight>Карта</TextLight>
          </TextBlock>
          <ButtonNav class="flex items-center gap-[10px]" :to="'/referral-program/withdrawal/card'"
            :is-first-item="true" :is-last-item="true">
            {{ currentCard ? cardNumberMask(currentCard.name) : 'Выберите карту' }} <DynamicCardLogo
              :card-number="currentCard?.name || ''"></DynamicCardLogo>
          </ButtonNav>
        </div>
        <div>
          <DynamicWithdrawalInput currency="USDT" :value="withdrawalAmount || 0"
            @input="value => withdrawalAmount = value"></DynamicWithdrawalInput>
          <!-- <DynamicWithdrawalOutput currency="RUB" :value="24546.32432423 || 0"></DynamicWithdrawalOutput> -->
        </div>
        <div>
          <ButtonMain @click="onSubmit()"
            :class="{ 'disabled': !currentCard?.name || !currentCard?.name.trim() || Number.isNaN(withdrawalAmount) || Number(withdrawalAmount) < 100 }">
            Подтвердить операцию</ButtonMain>
        </div>

        <TextBlock class="mx-[-16px] mt-[-20px]">
          <TextLight>Пожалуйста, проверяйте номер введённого кошелька, ошибочно проведенную операцию аннулировать
            невозможно.</TextLight>
        </TextBlock>
      </template>
      <template v-else>
        <div>
          <TextBlock class="uppercase">
            <TextLight>Сеть</TextLight>
          </TextBlock>
          <ButtonNav :to="'/referral-program/withdrawal/network'" :is-first-item="true" :is-last-item="true">
            {{ network ? network.network : 'Выберите сеть' }}
          </ButtonNav>
        </div>
        <div>
          <TextBlock class="uppercase">
            <TextLight>Кошелёк</TextLight>
          </TextBlock>
          <ButtonNav :to="'/referral-program/withdrawal/wallet'" :is-first-item="true" :is-last-item="true">
            {{ currentWallet?.name ? currentWallet?.name : 'Выберите кошелёк' }}
          </ButtonNav>
        </div>
        <DynamicWithdrawalInput currency="USDT" :network="network?.network" :value="withdrawalAmount"
          @input="value => withdrawalAmount = value"></DynamicWithdrawalInput>
        <div>
          <ButtonMain @click="onSubmit()"
            :class="{ 'disabled': !currentWallet?.name || !currentWallet?.name.trim() || !network?.network || Number.isNaN(withdrawalAmount) || withdrawalAmount < 100 || withdrawalAmount > (balanceAndLink?.profit_not_paid || 0) }">
            Подтвердить операцию</ButtonMain>
        </div>

        <TextBlock class="mx-[-16px] mt-[-20px]">
          <TextLight>Пожалуйста, проверяйте номер введённого кошелька, ошибочно проведенную операцию аннулировать
            невозможно.</TextLight>
        </TextBlock>
      </template>
    </BlockBody>

    <ModalInfo :is-loading="isRequestSending" title="Вы уверены в правильности введённых данных?"
      subtitle="ошибочно проведенную операцию аннулировать невозможно" @confirm="confirmHandler" @cancel="cancelHandler"
      :is-open="isConfirmModalOpen" :confirm-button-text="'Подтверждаю'"></ModalInfo>
    <ModalResult :is-open="isResultModalOpen" :icon="'✅'"
      :title="`Заявка на сумму ${withdrawalAmount.toLocaleString().replace(',','.')} RUB отправлена!`"
      :subtitle="'средства поступят на указанную карту после проверки оператором информации.'">
      <template #info>
        <TextNormal class="text-center">
          Заявка № 12345 от {{ dateParse(Date.now()) }}
        </TextNormal>
      </template>
      <template #buttons>
        <ButtonSecondary @click="nullifyData" to="/referral-program">Вернуться в Личный Кабинет</ButtonSecondary>
      </template>
    </ModalResult>
    <ModalResult :is-open="isRequestError" :icon="'❌'"
      :title="`Произошла ошибка при отправке запроса`"
      :subtitle="'Если ошибка повторяется, напишите об этом в чат бота'">
      <template #info>
        <TextNormal class="text-center">
          Пожалуйста, повторите операцию
        </TextNormal>
      </template>
      <template #buttons>
        <ButtonSecondary @click="isRequestError = false">Хорошо</ButtonSecondary>
      </template>
    </ModalResult>
  </PageBox>
</template>

<script lang="ts" setup>

const referralStore = useMyReferralStore()
const { network, withdrawalAmount, currentWallet, currentCard, withdrawalMethodForBank, withdrawalMethodForWallet, saveNewCard, saveNewWallet, currentWithdrawalType, withdrawalOptions } = storeToRefs(referralStore)
const onSelect = (name: string) => {
  currentWithdrawalType.value = {name}
}
const isWithdrawalThroughBank = computed(() => currentWithdrawalType.value?.name === withdrawalOptions.value[0].name)

const nullifyData =() => {
  network.value = null
  withdrawalAmount.value = 0
  currentWallet.value = null
  currentCard.value = null
  saveNewCard.value = true
  saveNewWallet.value = true
}
const userStore = useMyUserStore()
const { balanceAndLink, userId } = storeToRefs(userStore)

watch(withdrawalAmount, (value) => {
  if (balanceAndLink.value && value && value > balanceAndLink.value?.profit_not_paid) {
    withdrawalAmount.value = useRoundAmout(balanceAndLink.value?.profit_not_paid, 3)
  }
})
onMounted(() => {
  if (withdrawalAmount.value === 0)
    withdrawalAmount.value = useRoundAmout(balanceAndLink.value?.profit_not_paid, 3)
})
const isConfirmModalOpen = ref(false)
const isResultModalOpen = ref(false)
const isRequestSending = ref(false)
const isRequestError = ref(false)
const onSubmit = () => {
  isConfirmModalOpen.value = true
}
const cancelHandler = () => {
  isConfirmModalOpen.value = false
}
type RequestBody = {
  user_id: number | null
  amount: number | null
  withdrawal_method: string | null
  crypto_network: string | null
  wallet: string | null
  wallet_save_status: boolean
}
const confirmHandler = async () => {
  let body: RequestBody;
  if (isWithdrawalThroughBank.value) {
    body = {
      user_id: userId.value,
      amount: withdrawalAmount.value,
      withdrawal_method: withdrawalMethodForBank.value,
      crypto_network: null,
      wallet: currentCard.value?.name || null,
      wallet_save_status: saveNewCard.value
    }
  } else {
    body = {
      user_id: userId.value,
      amount: withdrawalAmount.value,
      withdrawal_method: withdrawalMethodForWallet.value,
      crypto_network: network.value?.network || null,
      wallet: currentWallet.value?.name || null,
      wallet_save_status: saveNewWallet.value
    }
  }
  isRequestSending.value = true
  try {
    const result = await $fetch(BASE_URL + 'withdrawal/create/', {
      method: "post",
      body
    })
    console.log(result)
    isResultModalOpen.value = true
  } catch (e) {
    console.error(e)
    isRequestError.value = true
  } finally {
    isRequestSending.value = false
    isConfirmModalOpen.value = false
  }
}

</script>

<style></style>