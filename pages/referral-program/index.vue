<template>
  <PageBox>
    <BlockBody>
      <TextHeading class="text-center px-[20px]">Личный кабинет</TextHeading>
      <div>
        <BlockCommon class="py-[20px] px-[16px] rounded-[20px]">
          <div class="flex flex-col">
            <TextLight class="uppercase">Текущий баланс</TextLight>
            <div class="flex items-center justify-between">
              <div class=" py-[4px]  w-[calc(100%-120px)]">
                <div class="text-[24px] leading-[44px] bg-transparent inline-block" type="text">{{ balance }}</div>
              </div>
              <div class="relative flex-shrink-0 pr-[15px] flex items-center gap-[10px]">
                <span class="block w-[36px] h-[36px] bg-no-repeat bg-contain"
                  :style="`background-image: url('${currencyInfo.iconUrl}')`"></span>
                <span class="flex flex-col w-[60px]">
                  <TextNormal class="text-left">{{ currencyInfo.currencyName }}</TextNormal>
                </span>
              </div>
            </div>
          </div>
        </BlockCommon>
        <div class="mt-[10px]">
          <TextBlock class="uppercase">
            <TextLight class="mb-[5px]"> за всё время </TextLight>
            <TextLight class="text-[17px] leading-[22px]"> {{ balanceAllTime }} USDT</TextLight>
          </TextBlock>
        </div>
      </div>
      <div>
        <ButtonMain :to="'/referral-program/withdrawal'" :class="{ 'disabled': balance < 100 }">Вывод средств</ButtonMain>
        <TextBlock class="pl-0">
          <TextLight>Минимальная сумма вывода 100 USDT.</TextLight>
        </TextBlock>
      </div>
      <div>
        <TextBlock class="uppercase">
          <TextLight>Операции</TextLight>
        </TextBlock>
        <ButtonNav :to="''" :is-first-item="true" :is-last-item="true">
          История выплат и зачислений
        </ButtonNav>
        <TextBlock>
          <TextLight>Обратите внимание, что в истории отображаются только 10 последних операций. Для детальной выписки
            нажмите “Заказать выписку”.</TextLight>
        </TextBlock>
      </div>
      <ButtonMain class="flex items-center justify-center gap-[20px]">
          Моя реферальная ссылка
          <SvgCopy></SvgCopy>
      </ButtonMain>
    </BlockBody>
  </PageBox>
</template>

<script lang="ts" setup>
const currencyInfo = {
  currencyName: 'USDT',
  iconUrl: '/img/svg/usdt.svg',
  network: 'TRC-20'
}
const userStore = useMyUserStore()
const { balanceAndLink, wallets, history } = storeToRefs(userStore)

const balance = computed(() => useRoundAmout(balanceAndLink.value?.profit_not_paid || 0, 3))
const balanceAllTime = computed(() => useRoundAmout(balanceAndLink.value?.profit_all_time || 0, 3))

</script>

<style></style>