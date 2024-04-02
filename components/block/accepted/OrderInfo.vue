<template>
    <TextNormal class="mb-[15px] text-center">
      Заявка № {{orderId}}
      </TextNormal>
      <TextAcceptedNormal class="mb-[5px]">{{place.country}}, {{place.city}}, COIN</TextAcceptedNormal>
      <TextAcceptedNormal>{{givenCurrency.amount}} {{givenCurrency.name}} {{givenCurrency.comment}} – {{gotCurrency.amount}} {{gotCurrency.name}} {{gotCurrency.comment}}</TextAcceptedNormal>
</template>
<script lang="ts" setup>
import type {OrderInfoProps} from '~/utils/useOrderInfoProps'

const props = defineProps<OrderInfoProps>()
</script>

<style>

</style>