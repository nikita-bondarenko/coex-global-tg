<template>
  <ButtonOption :class="{ 'pointer-events-none': value?.name === option.name }" @click.prevent="onClick(option)"
    v-for="(option, index) in options" :key="option.name" :is-first-item="index === 0"
    :is-last-item="index === options.length - 1" :is-current="value?.name === option.name">
    {{ cardNumberMask(option.name) }} <img :class="getCardType(option.name).className" :src="getCardType(option.name).img" alt="">
  </ButtonOption>
</template>

<script lang="ts" setup>

type Option = {
  name: string
}

type Props = {
  options: Option[],
  value?: Option | null
}
const props = defineProps<Props>()
const emits = defineEmits<{
  select: [option: Option]
}>()
const router = useRouter()

const onClick = (option: Option) => {
  emits('select', option)
  router.go(-1)
}

</script>

<style></style>