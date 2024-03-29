<template>
    <ButtonRateSelect to="/country">
      <div class="flex items-center gap-[5px] ">
        <img class="w-[19px] h-[18px]" v-show="!!iconUrl" :src="iconUrl" alt="Флаг">
        <TextRateSelect><slot></slot></TextRateSelect>
       
      </div>
    </ButtonRateSelect>
</template>

<script lang="ts" setup>
const props = defineProps<{iconUrl?: string}>()
</script>

<style>

</style>