<template>
  <BlockAcceptedWindow>
    <template #order-info>
      <BlockAcceptedOrderInfo v-bind="orderInfoProps"></BlockAcceptedOrderInfo>
    </template>
    <template #chat-button>
      <ButtonAcceptedChat to="/operator" @click="closeApp" class="font-normal">Перейти в чат с оператором</ButtonAcceptedChat>
    </template>
    <template #menu-button>
      <ButtonSecondary to="/">В главное меню</ButtonSecondary>
    </template>
  </BlockAcceptedWindow>
</template>

<script lang="ts" setup>
const orderInfoProps = useOrderInfoProps()
const closeApp = () => {
    //@ts-ignore
     window.Telegram.WebApp.close()
}
</script>

<style></style>