<template>
  <PageBox>  
  <BlockAcceptedWindow :key="'accepted'">
    <template #order-info>
      <BlockAcceptedOrderInfo v-bind="orderInfoProps"></BlockAcceptedOrderInfo>
    </template>
    <template #chat-button>
      <ButtonAcceptedChat @click="goToOperator" class="font-normal">Перейти в чат с оператором</ButtonAcceptedChat>
    </template>
    <template #menu-button>
      <ButtonSecondary to="/">В главное меню</ButtonSecondary>
    </template>
  </BlockAcceptedWindow>
  </PageBox>  
</template>

<script lang="ts" setup>
const orderInfoProps = useOrderInfoProps()

</script>

<style></style>