<template>
  <div>
    <div class="rounded-[20px] px-[16px] py-[11px] bg-dark flex justify-between items-center">
      <div class="w-[calc(100%-70px)]">
        <div class="text-gray text-[14px] leading-[22px]">Номер карты</div>
        <input v-model="card" class="text-[17px] leading-[22px] text-white bg-transparent w-full" type="text">
      </div>
      <DynamicCardLogo :card-number="card"></DynamicCardLogo>
    </div>
  </div>
</template>

<script lang="ts" setup>
const emits = defineEmits<{ input: [value: string] }>()
const card = ref('')
const mask = (str: string) => {
  let res = '';
  for (let i = 0; i < str.length; i++) {
    if ((i) % 4 === 0)
      res += ' ' + str[i]
    else
      res += str[i]
  }
  return res
}
const clear = (str: string) => {
  return str.trim().split(' ').join('')
}

watch(card, (value, oldValue) => {
  const clearValue = clear(value)
  let res = clearValue;
  if (Number.isNaN(Number(clearValue))) {
    res = clear(oldValue)
  }
  if (clearValue.length > 18) {
    res = clearValue.slice(0, 18)
  }
  card.value = mask(res)
  emits('input', res)
})
</script>

<style></style>