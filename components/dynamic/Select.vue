<template>
  <ButtonOption :class="{'pointer-events-none': value?.name === option.name}" @click.prevent="onClick(option)" v-for="(option, index) in options" :key="option.name"
    :is-first-item="index === 0" :is-last-item="index === options.length - 1" :is-current="value?.name === option.name">
    {{ option.name }}
  </ButtonOption>
</template>

<script lang="ts" setup>

export type Option = {
  name: string
}

type Props = {
  options: Option[],
  value?: Option | null
}
const props = defineProps<Props>()
const emits = defineEmits<{
  select: [name: string]
}>()
const router = useRouter()

const onClick = (option: Option) => {
  emits('select', option.name)
  router.go(-1)

}

</script>

<style></style>