<template>
  <div class="flex flex-col">
    <TextLight class="uppercase">{{label}}</TextLight>
    <div class="flex items-center justify-between">
      <div class=" py-[4px]  w-[calc(100%-120px)]">
        <input @keypress="onInput" @focus="emits('setIsInputFocused', true)" @blur="emits('setIsInputFocused', false)" v-model="input" class="text-[24px] leading-[1.2] bg-transparent inline-block" type="text">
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

watch(input, (value, oldValue) => {
  if (Number.isNaN(Number(value))) {
    input.value = oldValue
    return
  }
  input.value = Number(value)
  if (input.value !== props.value) {
    emits('setValue', typeof input.value === 'number' ? input.value : 0)
  }
}
)

watch(() =>props.value, (value) => {
  if (value !== input.value) {
    input.value = value
  }
}
)

const onInput = (e: Event) => {
  //@ts-ignore
console.log(e.target?.value)
  //@ts-ignore

// e.target?.value = 0
}

</script>

<style></style>