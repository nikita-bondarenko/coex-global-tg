<template>
  <PageBox>
    <BlockBody class="pointer-events-none">
      <div>
        <TextBlock>
          <TextLight>РЕГИОН</TextLight>
        </TextBlock>
        <ButtonNav :is-first-item="true" :is-last-item="false" :to="'/'">{{ selectedCountry?.name }}
        </ButtonNav>
        <ButtonNav :is-first-item="false" :is-last-item="true" :to="'/'">{{ selectedCity?.name }}
        </ButtonNav>
      </div>
      <DynamicCalculator :is-change-disabled="true" @change-currencies="">
        <template #givenCurrencyInput>
          <DynamicCalculatorInput :link="'/'" @set-value="" @set-is-input-focused="" :label="'вы отдаёте'"
            :currency-comment="givenCurrencyComment || ''" :currency-icon="givenCurrencyIcon || ''"
            :currency-name="givenCurrencyName || ''" :value="givenCurrencyAmount"></DynamicCalculatorInput>
        </template>
        <template #gotCurrencyInput>
          <DynamicCalculatorInput :link="'/'" @set-value="" @set-is-input-focused="" :label="'вы получаете'"
            :currency-comment="gotCurrencyComment || ''" :currency-icon="gotCurrencyIcon || ''"
            :currency-name="gotCurrencyName || ''" :value="gotCurrencyAmount">
          </DynamicCalculatorInput>
        </template>
      </DynamicCalculator>
      <ButtonMain @click="sendOrder" class="pointer-events-auto" to="/order/accepted">Оставить заявку</ButtonMain>
      <ButtonSecondary class="pointer-events-auto mt-[-10px]" @click="closeApp">Перейти в чат с оператором</ButtonSecondary>
      <ButtonOption class="pointer-events-auto"  @click="saveStoryButtonClick()" 
    :is-first-item="true" :is-last-item="true" :is-current="isGoingToSave">
    Хотите сохранить историю по сделке?
  </ButtonOption>
      <div>
        <TextInfo class="max-w-[200px] mb-[10px]">Пожалуйста, проверьте введённую вами информацию
        </TextInfo>
        <TextInfo class="max-w-[320px]">При закрытии приложения выставленные условия по&nbsp;сделке не
          сохраняются
        </TextInfo>
      </div>
        <TextInfo class="max-w-[320px]">Фиксация цены происходит в&nbsp;момент отправки клиентом тезера или при передаче наличных средств в&nbsp;офисе обменника
        </TextInfo>
    </BlockBody>
  </PageBox>
</template>

<script lang="ts" setup>
import iconRefs from '~/utils/useIconsForCurrencies'

const currencyComents = useCommentsForCurrency()

const store = useMyExchangeStore()
const { selectedCountry, selectedCity, givenCurrency, gotCurrency, givenCurrencyAmount, gotCurrencyAmount } = storeToRefs(store)

const givenCurrencyIcon = computed(() => iconRefs.find(ref => ref.currencyName === givenCurrency?.value?.name)?.iconUrl)
const gotCurrencyIcon = computed(() => iconRefs.find(ref => ref.currencyName === gotCurrency?.value?.name)?.iconUrl)
const givenCurrencyName = computed(() => givenCurrency?.value?.name)
const gotCurrencyName = computed(() => gotCurrency?.value?.name)
const givenCurrencyComment = computed(() => currencyComents.find(comment => comment.crypto === givenCurrency?.value?.crypto)?.comment)
const gotCurrencyComment = computed(() => currencyComents.find(comment => comment.crypto === gotCurrency?.value?.crypto)?.comment)
const isGoingToSave = ref(true)
const saveStoryButtonClick = () => {
isGoingToSave.value = !isGoingToSave.value
}
const sendOrder = async () => {
  const userStore = useMyUserStore()
  const { userId } = storeToRefs(userStore)
  const res = await $fetch(BASE_URL + 'prefill/create/', {
    method: "POST",
    body: {
      "save_status": isGoingToSave.value,
      "user_id": userId.value,
      "country": selectedCountry?.value?.name,
      "city": selectedCity?.value?.name,
      "currency_give": givenCurrency?.value?.name,
      "currency_receive": gotCurrency?.value?.name,
      "amount_give": givenCurrencyAmount?.value,
      "amount_receive": gotCurrencyAmount?.value,
      "rate_give": givenCurrency?.value?.ask,
      "rate_receive": gotCurrency?.value?.bid,
    }
  })
}



</script>

<style scoped>
:deep(.arrow-right) {
  display: none;
}
</style>