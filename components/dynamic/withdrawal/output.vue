<template>
  <BlockCommon class="py-[20px] px-[16px] rounded-[20px]">
    <div class="flex flex-col">
      <div class="flex items-center justify-between">
        <span class="text-[24px] leading-[1.2] bg-transparent inline-block">Итого:</span>
        <div class="relative flex-shrink-0 flex items-center gap-[20px]">
          <span class="text-[24px] leading-[1.2] bg-transparent inline-block">{{ useRoundAmout(value, 3).toLocaleString().replace(',', '.')}}</span>
          <span class="flex flex-col w-fit">
            <TextNormal>{{ currency }}</TextNormal>
          </span>
        </div>
      </div>
    </div>
  </BlockCommon>
</template>

<script lang="ts" setup>
const props = defineProps<{ value: number, currency: string }>()

</script>

<style></style>