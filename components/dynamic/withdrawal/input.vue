<template>
  <div>
    <TextBlock class="uppercase">
      <TextLight>Сумма</TextLight>
    </TextBlock>
    <BlockCommon class="py-[20px] px-[16px] rounded-[20px]">
      <div class="flex flex-col">
        <div class="flex items-center justify-between">
          <div class=" py-[4px]  w-[calc(100%-60px)]">
            <input v-model="input" class="text-[24px] leading-[1.2] bg-transparent inline-block" type="text">
          </div>
          <div class="relative flex-shrink-0 flex items-center gap-[10px]">
            <span class="flex flex-col w-fit">
              <TextNormal>{{ currency }}</TextNormal>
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
const emits = defineEmits<{ input: [value: number] }>()

const input = ref('0')

watch(() => props.value, (value) => {
  if (value !== Number(input.value)) {
    input.value = String(value).replace(',','.')
    }
}, {immediate:true})

watch(input, (value, oldValue) => {
  let res = value
  if (Number.isNaN(Number(value))) {
    //@ts-ignore
    if (value[value.length - 1] !== '.')
      res = oldValue
  }
  if (res[0] === '0' && res.length > 1) {
    res = res.slice(1)
  }
  input.value = res
  if (Number(res) !== props.value) {
    emits('input', Number(res))
  }
}
)
</script>

<style></style>