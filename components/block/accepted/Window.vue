<template>
  <BlockCommon class="px-[28px] py-[40px]">
    <BlockAcceptedDevided >
      <span class="block text-[22px] leading-[28px] mb-[5px]">🕒</span>
      <h1 class="text-[22px] leading-[28px] font-semibold text-center max-w-[200px] mb-[10px]">Ваша заявка
        принята в работу</h1>
      <TextAcceptedNormal class="max-w-[270px]">Пожалуйста, подождите ответа оператора, он отвечает в течение
        5-6 минут</TextAcceptedNormal>
    </BlockAcceptedDevided>
    <BlockAcceptedDevided>
      <slot name="order-info"></slot>

    </BlockAcceptedDevided>
    <slot class="" name="chat-button"></slot>
    <slot name="menu-button"></slot>

  </BlockCommon>
</template>

<script lang="ts" setup>

</script>

<style></style>