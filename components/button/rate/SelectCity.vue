<template>
 <ButtonRateSelect to="/city">
      <span class="flex flex-col gap-[0px]">
        <TextSmall class="mb-[-3px]">Город</TextSmall>
        <TextRateSelect><slot></slot></TextRateSelect>
      </span>
    </ButtonRateSelect>
</template>

<script lang="ts" setup>

</script>

<style>

</style>