<template>
    <ButtonRateSelect :to="to ? to : '/country'">
      <div class="flex items-center gap-[5px] "><ImgCountry :icon="iconUrl"></ImgCountry>
        <TextRateSelect><slot></slot></TextRateSelect>
      </div>
    </ButtonRateSelect>
</template>

<script lang="ts" setup>
const props = defineProps<{iconUrl?: string, to?:string}>()
</script>

<style>

</style>