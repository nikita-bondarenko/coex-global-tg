<template>
  <PageBox>
    <BlockBody>
      <div>
        <TextBlock class="uppercase">
          <TextLight>Способ вывода</TextLight>
        </TextBlock>
        <DynamicSelect :options="withdrawalOptions" :value="currentWithdrawal" @select="onSelect"></DynamicSelect>
      </div>
      <template v-if="isWithdrawalThroughBank"></template>
      <template v-else>
        <div>
          <TextBlock class="uppercase">
            <TextLight>Сеть</TextLight>
          </TextBlock>
          <ButtonNav :to="'/referral-program/withdrawal/network'" :is-first-item="true" :is-last-item="true">
            {{network ? network.network : 'Выберите сеть'}}
          </ButtonNav>
        </div>
        <div>
          <TextBlock class="uppercase">
            <TextLight>Кошелёк</TextLight>
          </TextBlock>
          <ButtonNav :to="''" :is-first-item="true" :is-last-item="true">
            Выберите кошелёк
          </ButtonNav>
        </div>
        <DynamicWithdrawalInput currency="USDT" :network="network?.network" :value="withdrawalAmount || 0" @input="value => withdrawalAmount = value"></DynamicWithdrawalInput>
        <ButtonMain>Подтвердить операцию</ButtonMain>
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
const currentWithdrawal = ref(withdrawalOptions[1])

const onSelect = (name: string) => {
  const withdrawal = withdrawalOptions.find(option => option.name === name)
  if (withdrawal)
    currentWithdrawal.value = withdrawal
}

const isWithdrawalThroughBank = computed(() => currentWithdrawal.value === withdrawalOptions[1])
const referralStore = useMyRefferalStore()
const { network, withdrawalAmount } = storeToRefs(referralStore)

const userStore = useMyUserStore()
const { balanceAndLink } = storeToRefs(userStore)

</script>

<style></style>