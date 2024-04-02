<template>
    <header class="border-b-[0.5px] border-b-border pb-[11px]">
        <div :class="{'opacity-0 pointer-events-none': isOrderAceptedPage}" class="max-w-[390px] mx-auto px-[16px] grid grid-cols-3  pt-[16px]  items-center ">
            <button class="col-[1/2]" v-show="!isHomePage" @click.prevent="router.go(-1)" >
                <span class="flex items-center gap-[9px]">
                    <SvgArrow class="rotate-[180deg] w-[9px] h-[18px]"></SvgArrow>
                    <TextHeader>Назад</TextHeader>  
                </span>
            </button>
            <TextHeader v-show="!!pageName" class="whitespace-nowrap col-[2/3] font-semibold text-center justify-self-center">{{ pageName }}</TextHeader>
            <NuxtLink to="/operator" class="col-[3/4] justify-self-end" ><TextHeader class="font-semibold">Готово</TextHeader></NuxtLink>
        </div>
    </header>
    <main class="max-w-[390px] p-[16px] pb-[32px] mx-auto">
        <slot />
    </main>

</template>

<script lang="ts" setup>

const route = useRoute()
const router = useRouter()
const isHomePage = computed(() => route.fullPath === '/')
const pageName = computed(() => useSiteMap().find(page => page.path === route.fullPath)?.title)
const isOrderAceptedPage = computed(() => route.fullPath === '/accepted')
</script>

<style></style>