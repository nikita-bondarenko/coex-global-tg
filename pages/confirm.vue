<template>
  <BlockBody class="pointer-events-none">
    <div>
      <TextBlock>
        <TextLight>РЕГИОН</TextLight>
      </TextBlock>
      <ButtonNav :is-first-item="true" :is-last-item="false" :to="'/country'">{{ selectedCountry?.name }}
      </ButtonNav>
      <ButtonNav :is-first-item="false" :is-last-item="true" :to="'/city'">{{ selectedCity?.name }}
      </ButtonNav>
    </div>
    <DynamicCalculator @change-currencies="">
      <template #givenCurrencyInput>
        <DynamicCalculatorInput :link="'/given-currency'" @set-value="" @set-is-input-focused="" :label="'вы отдаёте'"
          :currency-comment="givenCurrencyComment || ''" :currency-icon="givenCurrencyIcon || ''"
          :currency-name="givenCurrencyName || ''" :value="givenCurrencyAmount"></DynamicCalculatorInput>
      </template>
      <template #gotCurrencyInput>
        <DynamicCalculatorInput :link="'/got-currency'" @set-value="" @set-is-input-focused="" :label="'вы получаете'"
          :currency-comment="gotCurrencyComment || ''" :currency-icon="gotCurrencyIcon || ''"
          :currency-name="gotCurrencyName || ''" :value="gotCurrencyAmount">
        </DynamicCalculatorInput>
      </template>
    </DynamicCalculator>
    <TextBlock>
      <TextLight class="uppercase pr-[70px]">Пожалуйста, проверьте введённую
        вами информацию</TextLight>
    </TextBlock>
    <ButtonMain class="pointer-events-auto" to="/accepted">Оставить заявку</ButtonMain>

  </BlockBody>
</template>

<script lang="ts" setup>
import iconRefs from '~/utils/useIconsForCurrencies'

const currencyComents = useCommentsForCurrency()

const store = useMyRatesStore()
const { selectedCountry, selectedCity, givenCurrency, gotCurrency, givenCurrencyAmount, gotCurrencyAmount } = storeToRefs(store)

const givenCurrencyIcon = computed(() => iconRefs.find(ref => ref.currencyName === givenCurrency?.value?.name)?.iconUrl)
const gotCurrencyIcon = computed(() => iconRefs.find(ref => ref.currencyName === gotCurrency?.value?.name)?.iconUrl)
const givenCurrencyName = computed(() => givenCurrency?.value?.name)
const gotCurrencyName = computed(() => gotCurrency?.value?.name)
const givenCurrencyComment = computed(() => currencyComents.find(comment => comment.crypto === givenCurrency?.value?.crypto)?.comment)
const gotCurrencyComment = computed(() => currencyComents.find(comment => comment.crypto === gotCurrency?.value?.crypto)?.comment)


</script>

<style></style>