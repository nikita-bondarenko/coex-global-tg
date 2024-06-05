<template>
    <PageBox>  
  <DynamicSelect  :options="options" :value="currentOption" @select="onSelect"></DynamicSelect>
</PageBox>  

</template>

<script lang="ts" setup>
import { storeToRefs } from 'pinia';
const timeOptions = useStoryTimeOptions()

const store = useMyStoryStore()
const { currentStoryTime, selectedStoryTime } = storeToRefs(store)
const options = timeOptions.map(option => ({ name: option.name }))
const currentOption = computed(() => ({ name: currentStoryTime.value.name }))
const onSelect = (name: string) => {
  const selectedTime = timeOptions.find(time => time.name === name)
  if (selectedTime)
    selectedStoryTime.value = selectedTime
}
</script>

<style></style>