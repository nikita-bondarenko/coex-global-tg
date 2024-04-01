<template>
  <div class="flex flex-col">
    <TextLight class="uppercase">{{label}}</TextLight>
    <div class="flex items-center justify-between">
      <div class=" py-[4px]  w-[calc(100%-120px)]">
        <input @focus="emits('setIsInputFocused', true)" @blur="emits('setIsInputFocused', false)" v-model="input" class="text-[24px] leading-[1.2] bg-transparent inline-block" type="number">
      </div>
      <NuxtLink :to="link" class="relative flex-shrink-0 pr-[15px] flex items-center gap-[10px]">
        <span class="block w-[36px] h-[36px] bg-no-repeat bg-contain"
          :style="`background-image: url('${currencyIcon}')`"></span>
        <span class="flex flex-col w-[60px]">
          <TextNormal class="text-left">{{ currencyName }}</TextNormal>
          <TextSmall class="text-[11px] text-left">{{ currencyComment }}</TextSmall>
        </span>
        <SvgArrow class="absolute top-[50%] translate-y-[-50%] right-[0px]"></SvgArrow>
      </NuxtLink>
    </div>
  </div>
</template>

<script lang="ts" setup>


type Props = {
  currencyIcon: string,
  currencyName: string,
  currencyComment: string,
  value: number,
  label:string,
  link:string
}

type Emits = {
  setValue: [value: number],
  setIsInputFocused: [value:boolean]
}

const props = defineProps<Props>()
const emits = defineEmits<Emits>()

const input = ref(props.value)

watch(input, (value) => {
  if (value !== props.value) {
    emits('setValue', typeof value === 'number' ? value : 0)
  }
}
)

watch(() =>props.value, (value) => {
  if (value !== input.value) {
    input.value = value
  }
}
)

</script>

<style></style>