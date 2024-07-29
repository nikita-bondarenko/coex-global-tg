<template>
  <div>
    <TextBlock class="uppercase">
      <TextLight>Сумма</TextLight>
    </TextBlock>
    <BlockCommon class="py-[20px] px-[16px] rounded-[20px]">
      <div class="flex flex-col">
        <div class="flex items-center justify-between">
          <div class=" py-[4px]  w-[calc(100%-60px)]">
            <input :value="Number(value)" @input="inputHandler" class="text-[24px] leading-[1.2] bg-transparent inline-block" type="text">
          </div>
          <div class="relative flex-shrink-0 flex items-center gap-[10px]">
            <span class="flex flex-col w-fit">
              <TextNormal >{{ currency }}</TextNormal>
              <TextSmall v-if="!!network" class="text-[11px] text-left">{{ network }}</TextSmall>
            </span>
          </div>
        </div>
      </div>
    </BlockCommon>
    <TextBlock>
      <TextLight class="text-right">Минимальная сумма 100 USDT</TextLight>
    </TextBlock>
  </div>
</template>

<script lang="ts" setup>
const props = defineProps<{ network?: string, value: number, currency: string }>()
const emits = defineEmits<{input: [value: number]}>()

const inputHandler = (e:Event) => {
    //@ts-ignore

  const value = Number(e.target?.value)
  if (!Number.isNaN(value)) { 

    emits('input',  value)

  }

}
</script>

<style></style>