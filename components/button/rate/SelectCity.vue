<template>
 <ButtonRateSelect :to="to ? to :'/city'">
      <span class="flex flex-col gap-[0px]">
        <TextSmall class="mb-[-3px]">Город</TextSmall>
        <TextRateSelect><slot></slot></TextRateSelect>
      </span>
    </ButtonRateSelect>
</template>

<script lang="ts" setup>
defineProps<{to?:string}>()
</script>

<style>

</style>