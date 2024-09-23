<template>
  <PageBox>
    <BlockBody>
      <div>
        <TextBlock>
          <TextLight>РЕГИОН</TextLight>
        </TextBlock>
        <ButtonNav :is-first-item="true" :is-last-item="!selectedCountry" :to="'/order/country'">{{
          selectedCountry?.name || 'Выберите страну' }}
        </ButtonNav>
        <ButtonNav v-if="selectedCountry" :is-first-item="false" :is-last-item="true" :to="'/order/city'">{{
          selectedCity?.name || 'Выберите город' }}
        </ButtonNav>
      </div>
      <DynamicCalculator :class="{ 'disabled': !selectedCity }" @change-currencies="changeCurrencies">
        <template #givenCurrencyInput>
          <DynamicCalculatorInput :link="'/order/currency/given'" @set-value="setGivenCurrencyAmount"
            @set-is-input-focused="setIsGivenCurrencyInputFocused" :label="'вы отдаёте'"
            :currency-comment="givenCurrencyComment || ''" :currency-icon="givenCurrencyIcon || ''"
            :currency-name="givenCurrencyName || ''" :value="givenCurrencyAmount"></DynamicCalculatorInput>
        </template>
        <template #gotCurrencyInput>
          <DynamicCalculatorInput :link="'/order/currency/got'" @set-value="setGotCurrencyAmount"
            @set-is-input-focused="setIsGotCurrencyInputFocused" :label="'вы получаете'"
            :currency-comment="gotCurrencyComment || ''" :currency-icon="gotCurrencyIcon || ''"
            :currency-name="gotCurrencyName || ''" :value="gotCurrencyAmount">
          </DynamicCalculatorInput>
        </template>
      </DynamicCalculator>
      <ButtonMain :class="{ 'disabled': !selectedCity }" to="/order/confirm">Далее</ButtonMain>
      <ButtonSecondary class=" mt-[-10px]" @click="callOperator">Перейти в чат с оператором</ButtonSecondary>
      <TextInfo class="max-w-[320px]">При закрытии приложения выставленные условия по&nbsp;сделке не сохраняются
      </TextInfo>
      <TextInfo class="max-w-[320px]">Фиксация цены происходит в&nbsp;момент отправки клиентом тезера или при передаче наличных средств в&nbsp;офисе обменника
      </TextInfo>
    </BlockBody>
  </PageBox>
</template>

<script lang="ts" setup>
import iconRefs from '~/utils/useIconsForCurrencies'

const currencyComents = useCommentsForCurrency()

const store = useMyExchangeStore()
const { selectedCountry, selectedCity, firstGivenCurrency, firstGotCurrency, givenCurrency, gotCurrency, givenCurrencyAmount, gotCurrencyAmount } = storeToRefs(store)
const givenCurrencyIcon = computed(() => iconRefs.find(ref => ref.currencyName === givenCurrency?.value?.name)?.iconUrl)
const gotCurrencyIcon = computed(() => iconRefs.find(ref => ref.currencyName === gotCurrency?.value?.name)?.iconUrl)
const givenCurrencyName = computed(() => givenCurrency?.value?.name)
const gotCurrencyName = computed(() => gotCurrency?.value?.name)
const givenCurrencyComment = computed(() => currencyComents.find(comment => comment.crypto === givenCurrency?.value?.crypto)?.comment)
const gotCurrencyComment = computed(() => currencyComents.find(comment => comment.crypto === gotCurrency?.value?.crypto)?.comment)

const changeCurrencies = () => {
  if (gotCurrency.value?.ask && givenCurrency.value?.bid) {
    const newGivenCurrency = gotCurrency.value
    const newGotCurrency = givenCurrency.value

    const isGivenCurrencyCrypto = !!givenCurrency.value.crypto
    if (isGivenCurrencyCrypto) {
      const newGotCurrencyAmount = givenCurrencyAmount.value
      gotCurrencyAmount.value = newGotCurrencyAmount
    } else {
      const newGivenCurrencyAmount = gotCurrencyAmount.value
      givenCurrencyAmount.value = newGivenCurrencyAmount
    }
    gotCurrency.value = newGotCurrency
    givenCurrency.value = newGivenCurrency
  }
}

const isGivenCurrencyInputFocused = ref(false)
const isGotCurrencyInputFocused = ref(false)

const setIsGivenCurrencyInputFocused = (value: boolean) => {
  isGivenCurrencyInputFocused.value = value
}

const setIsGotCurrencyInputFocused = (value: boolean) => {
  isGotCurrencyInputFocused.value = value
}

const setGivenCurrencyAmount = (value: number) => {
  givenCurrencyAmount.value = value
}

const setGotCurrencyAmount = (value: number) => {
  gotCurrencyAmount.value = value

}


watch(givenCurrencyAmount, (value) => {
  if (!isGotCurrencyInputFocused.value && givenCurrency.value?.ask && gotCurrency.value?.bid) {
    const newGotCurrencyAmount = useRoundAmout(value * gotCurrency.value?.bid / givenCurrency.value?.ask, 3)
    gotCurrencyAmount.value = newGotCurrencyAmount

  }
}, { immediate: true }
)

watch(gotCurrencyAmount, (value) => {
  if (!isGivenCurrencyInputFocused.value && givenCurrency.value?.ask && gotCurrency.value?.bid) {
    const newGivenCurrencyAmount = useRoundAmout(value * givenCurrency.value?.ask / gotCurrency.value?.bid, 3)
    givenCurrencyAmount.value = newGivenCurrencyAmount
  }
}, { immediate: true }
)

watch(selectedCity, (value) => {
  // console.log(value)
  if (!value) return
  givenCurrency.value = selectedCity.value?.currencies.find(currency => currency.name === givenCurrency.value?.name && !!currency.ask) || firstGivenCurrency.value || null
  gotCurrency.value = selectedCity.value?.currencies.find(currency => currency.name === gotCurrency.value?.name && !!currency.bid) || firstGotCurrency.value || null

  if (!isGotCurrencyInputFocused.value && givenCurrency.value?.ask && gotCurrency.value?.bid) {
    const newGotCurrencyAmount = useRoundAmout(givenCurrencyAmount.value * gotCurrency.value?.bid / givenCurrency.value?.ask, 3)
    gotCurrencyAmount.value = newGotCurrencyAmount

  }

}, { deep: true, immediate: true })

watch(() => givenCurrency.value, (value) => {
  if (gotCurrency.value?.crypto === value?.crypto)
    gotCurrency.value = firstGotCurrency.value || null

  if (!isGotCurrencyInputFocused.value && givenCurrency.value?.ask && gotCurrency.value?.bid) {
    const newGotCurrencyAmount = useRoundAmout(givenCurrencyAmount.value * gotCurrency.value?.bid / givenCurrency.value?.ask, 3)
    gotCurrencyAmount.value = newGotCurrencyAmount
  }
}, { deep: true, immediate: true })



</script>

<style></style>