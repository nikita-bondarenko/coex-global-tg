<template>
    <header class="border-b-[0.5px] border-b-border pb-[11px]">
        <div :class="{ 'opacity-0 pointer-events-none': isOrderAceptedPage }"
            class="max-w-[390px] mx-auto px-[16px] grid grid-cols-3 relative pt-[16px]  items-center ">
            <button class="col-[1/2]" @click.prevent="goBack">
                <span class="flex items-center gap-[9px]">
                    <SvgArrow class="rotate-[180deg] w-[9px] h-[18px]"></SvgArrow>
                    <TextHeader>Назад</TextHeader>
                </span>
            </button>
            <TextHeader v-show="!!pageName"
                class="whitespace-nowrap col-[2/3] font-semibold text-center justify-self-center">{{ pageName }}
            </TextHeader>

            <button v-if="isHomePage" @click.stop="toggleList" class="col-[3/4] justify-self-end">
                <SvgBar></SvgBar>
            </button>
            <div v-if="isHomePage" @click.stop class="absolute z-50 top-[160%] right-[16px] flex flex-col"
                :class="{ 'opacity-0 pointer-events-none': !isListVisible, 'opacity-100 pointer-events-auto': isListVisible }">
                <!-- <ButtonTopBar @click="refreshButtonClick" :is-first-item="true" :is-last-item="false">
                    <span>Обновить страницу</span>
                    <SvgRefresh class="shrink-0"></SvgRefresh>
                </ButtonTopBar> -->
                <ButtonTopBar @click="policyButtonClick" :is-first-item="true" :is-last-item="true">
                    <span> Политика конфиденциальности</span>
                    <SvgBook class="shrink-0"></SvgBook>
                </ButtonTopBar>
            </div>
        </div>
    </header>
    <main v-if="isUserId" class="max-w-[390px] p-[16px] pb-[32px] mx-auto">
        <slot />
    </main>
    <main v-else class="max-w-[390px] p-[16px] pb-[32px] mx-auto">
        <TextBlock>
            <TextNormal>Произошла ошибка. Пожалуйста, откройте приложение заново.</TextNormal>
        </TextBlock>
    </main>

</template>

<script lang="ts" setup>
import closeApp from '~/utils/closeApp';
//@ts-ignore
Telegram.WebApp.ready(function() {
    //@ts-ignore
    console.log(Telegram.WebApp.isExpanded)
    //@ts-ignore
    Telegram.WebApp.expand();
});
const route = useRoute()
const router = useRouter()
const isHomePage = computed(() => route.fullPath.includes('/#'))
const pageName = computed(() => useSiteMap().find(page => page.path === route.fullPath)?.title)
const isOrderAceptedPage = computed(() => route.fullPath === '/accepted')
const isListVisible = ref(false)
//@ts-ignore
const isUserId = window?.Telegram?.WebApp?.initDataUnsafe?.user?.id
const goBack = () => {
    if (isHomePage.value) {
        closeApp()
    }
    else {
        router.go(-1)
    }
}
//@ts-ignore
window?.Telegram?.WebApp?.SettingsButton.hide()

const toggleList = () => {
    isListVisible.value = !isListVisible.value
}

const refreshButtonClick = () => {
    toggleList()
    location.reload()
}

const policyButtonClick = () => {
    toggleList()
    //@ts-ignore
    window.Telegram.WebApp.openLink('https://coex.global/docs/privacy.pdf');

}

onMounted(() => {
    document.body.addEventListener('click', (e) => {
        isListVisible.value = false
    })
})


</script>

<style></style>