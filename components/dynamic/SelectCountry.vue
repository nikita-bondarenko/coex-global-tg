<template>
  <ButtonOption :class="{ 'pointer-events-none': value?.name === option.name }" @click.prevent="onClick(option)"
    v-for="(option, index) in options" :key="option.name" :is-first-item="index === 0"
    :is-last-item="index === options.length - 1" :is-current="value?.name === option.name">
    <span class="flex items-center gap-[20px]">
      <ImgCountry :icon="option.icon"></ImgCountry>
      {{option.name}}
    </span>
  </ButtonOption>
</template>

<script lang="ts" setup>

type Option = {
  name: string,
  icon: string
}

type Props = {
  options: Option[],
  value?: Option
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