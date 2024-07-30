<template>
  <PageBox>
    <BlockBody>
      <div>
        <TextBlock class="uppercase">
          <TextLight>Способ вывода</TextLight>
        </TextBlock>
        <ButtonOption :class="{ 'pointer-events-none': currentWithdrawal?.name === option.name }"
          @click.prevent="onSelect(option.name)" v-for="(option, index) in withdrawalOptions" :key="option.name"
          :is-first-item="index === 0" :is-last-item="index === withdrawalOptions.length - 1"
          :is-current="currentWithdrawal?.name === option.name">
          {{ option.name }}
        </ButtonOption>
      </div>
      <template v-if="isWithdrawalThroughBank">
        <div>
          <TextBlock class="uppercase">
            <TextLight>Карта</TextLight>
          </TextBlock>
          <ButtonNav :to="'/referral-program/withdrawal/card'" :is-first-item="true" :is-last-item="true">
            {{ currentCard ? currentCard.name : 'Выберите карту' }}
          </ButtonNav>
        </div>
        <div>
          <DynamicWithdrawalInput currency="USDT" :value="withdrawalAmount || 0"
            @input="value => withdrawalAmount = value"></DynamicWithdrawalInput>
          <DynamicWithdrawalOutput currency="RUB" :value="24546.32432423 || 0"></DynamicWithdrawalOutput>
        </div>
        <ButtonMain
          :class="{ 'disabled': !currentCard?.name || !currentCard?.name.trim() || Number.isNaN(withdrawalAmount) || Number(withdrawalAmount) < 100 }">
          Подтвердить операцию</ButtonMain>
        <TextBlock class="px-0 mt-[-20px]">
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
        <DynamicWithdrawalInput currency="USDT" :network="network?.network" :value="withdrawalAmount || 0"
          @input="value => withdrawalAmount = value"></DynamicWithdrawalInput>
        <ButtonMain
          :class="{ 'disabled': !currentWallet?.name || !currentWallet?.name.trim() || !network?.network || Number.isNaN(withdrawalAmount) || Number(withdrawalAmount) < 100 }">
          Подтвердить операцию</ButtonMain>
        <TextBlock class="px-0 mt-[-20px]">
          <TextLight>Пожалуйста, проверяйте номер введённого кошелька, ошибочно проведенную операцию аннулировать
            невозможно.</TextLight>
        </TextBlock>
      </template>
    </BlockBody>
  </PageBox>
</template>

<script lang="ts" setup>
const withdrawalOptions = [
  { name: 'Банковская карта (RUB)' },
  { name: 'Криптовалюта (USDT)' }
]
const currentWithdrawal = ref(withdrawalOptions[0])

const onSelect = (name: string) => {
  const withdrawal = withdrawalOptions.find(option => option.name === name)
  if (withdrawal)
    currentWithdrawal.value = withdrawal
}

const isWithdrawalThroughBank = computed(() => currentWithdrawal.value.name === withdrawalOptions[0].name)
const referralStore = useMyRefferalStore()
const { network, withdrawalAmount, currentWallet, currentCard } = storeToRefs(referralStore)

const userStore = useMyUserStore()
const { balanceAndLink } = storeToRefs(userStore)

watch(withdrawalAmount, (value) => {
  if (balanceAndLink.value && value && value > balanceAndLink.value?.profit_not_paid) {
    withdrawalAmount.value = useRoundAmout(balanceAndLink.value?.profit_not_paid, 2)
  }
})

</script>

<style></style>