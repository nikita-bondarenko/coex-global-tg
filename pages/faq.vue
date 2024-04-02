<template>
  <BlockBody>
    <BlockFaqList>
      <BlockFaqItem v-for="(item, index) in faqs" :key="index" v-bind="item"></BlockFaqItem>
      <TextFaqSmall>Остались вопросы? Задайте их в чат оператору!</TextFaqSmall>
    </BlockFaqList>
    <ButtonMain :to="'/operator'">Задать вопрос оператору</ButtonMain>
  </BlockBody>
</template>

<script lang="ts" setup>
const faqs = useFaqs()
console.log(faqs)
</script>

<style></style>