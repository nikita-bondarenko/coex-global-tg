<template>
  <PageBox>  
  <BlockAcceptedWindow :key="'accepted'">
    <template #order-info>
      <BlockAcceptedOrderInfo v-bind="orderInfoProps"></BlockAcceptedOrderInfo>
    </template>
    <template #buttons>
      <ButtonAcceptedChat v-if="VIP" @click="goToPersonalManager" class="font-normal">Связаться с личным менеджером</ButtonAcceptedChat>
      <ButtonAcceptedChat @click="closeApp" class="font-normal">Перейти в чат с оператором</ButtonAcceptedChat>
      <ButtonSecondary to="/">В главное меню</ButtonSecondary>
    </template>

  </BlockAcceptedWindow>
  </PageBox>  
</template>

<script lang="ts" setup>
const orderInfoProps = useOrderInfoProps()
const store = useMyUserStore()
const {VIP, userInfo  } = storeToRefs(store)
const goToPersonalManager = () => {
  window.location.replace(userInfo.value?.personal_manager || '')
}
</script>

<style></style>