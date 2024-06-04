<template>
    <PageBox>  

  <BlockBody>
    <BlockFaqList>
      <BlockFaqItem v-for="(item, index) in faqList" :key="index" v-bind="item"></BlockFaqItem>
      <TextFaqSmall>Остались вопросы? Задайте их в чат оператору!</TextFaqSmall>
    </BlockFaqList>
    <ButtonMain @click.prevent="goToOperator">Задать вопрос оператору</ButtonMain>
  </BlockBody>
  </PageBox>  

</template>

<script lang="ts" setup>


export type FetchedFaq = {
        "weight": number,
        "title": string,
        "description": string
   
}

const faqList: FetchedFaq[] = await $fetch(BASE_URL + 'faq/')

</script>

<style></style>