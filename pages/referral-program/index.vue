<template>
  <PageBox>
    <BlockBody>
      <TextHeading class="text-center px-[20px]">Личный кабинет</TextHeading>
      <div>
        <BlockCommon class="py-[20px] px-[16px] rounded-[20px]">
          <div class="flex flex-col">
            <TextLight class="uppercase">Текущий баланс</TextLight>
            <div class="flex items-center justify-between">
              <div class="py-[4px] w-[calc(100%-120px)]">
                <div
                  class="text-[24px] leading-[44px] bg-transparent inline-block"
                  type="text"
                >
                  {{ balance }}
                </div>
              </div>
              <div
                class="relative flex-shrink-0 pr-[15px] flex items-center gap-[10px]"
              >
                <span
                  class="block w-[36px] h-[36px] bg-no-repeat bg-contain"
                  :style="`background-image: url('${currencyInfo.iconUrl}')`"
                ></span>
                <span class="flex flex-col w-[60px]">
                  <TextNormal class="text-left">{{
                    currencyInfo.currencyName
                  }}</TextNormal>
                </span>
              </div>
            </div>
          </div>
        </BlockCommon>
        <div class="mt-[10px]">
          <TextBlock class="uppercase">
            <TextLight class="mb-[5px]"> за всё время </TextLight>
            <TextLight class="text-[17px] leading-[22px]">
              {{ balanceAllTime }} USDT</TextLight
            >
          </TextBlock>
        </div>
      </div>
      <div>
        <ButtonMain
          :to="'/referral-program/withdrawal'"
          :class="{ disabled: !balanceAndLink?.output_status }"
          >Вывод средств
        </ButtonMain>
        <TextBlock class="pl-0">
          <TextLight>Минимальная сумма вывода 100 USDT.</TextLight>
        </TextBlock>
      </div>
      <div>
        <TextBlock class="uppercase">
          <TextLight>Операции</TextLight>
        </TextBlock>
        <ButtonNav
          :to="'/referral-program/story'"
          :is-first-item="true"
          :is-last-item="true"
        >
          История выплат и зачислений
        </ButtonNav>
        <TextBlock>
          <TextLight
            >Обратите внимание, что в истории отображаются только 10 последних
            операций. Для детальной выписки нажмите “Заказать
            выписку”.</TextLight
          >
        </TextBlock>
      </div>
      <div class="relative">
        <ButtonMain
          @click="copyLink"
          class="flex items-center justify-center gap-[20px]"
        >
          Моя реферальная ссылка
          <SvgCopy></SvgCopy>
        </ButtonMain>
        <BlockCommon
          :class="{
            'opacity-100': isLinkSuccessTooltipOpen || isLinkFailedTooltipOpen,
          }"
          class="absolute bottom-[50%] left-[50%] translate-x-[-50%] translate-y-[50%] transition-opacity opacity-0 pointer-events-none px-[12px] py-[6px]"
        >
          <TextLight
            v-if="isLinkSuccessTooltipOpen"
            class="w-[200px] text-center"
            >Ссылка скопирована в&nbsp;буфер обмена
            и&nbsp;отправленав&nbsp;чат</TextLight
          >
          <TextLight v-else class="w-[200px] text-center"
            >{{
              `Повторное получение ссылки возможно через ${linkButtonBlockedTime} секунд`
            }}
          </TextLight>
        </BlockCommon>
      </div>
    </BlockBody>
  </PageBox>
</template>

<script lang="ts" setup>
const currencyInfo = {
  currencyName: "USDT",
  iconUrl: "/img/svg/usdt.svg",
  network: "TRC-20",
};

const userStore = useMyUserStore();
const { balanceAndLink, wallets, history, userId } = storeToRefs(userStore);

const balance = computed(() =>
  useRoundAmout(balanceAndLink.value?.profit_not_paid || 0, 3)
);
const balanceAllTime = computed(() =>
  useRoundAmout(balanceAndLink.value?.profit_all_time || 0, 3)
);
const isLinkSuccessTooltipOpen = ref(false);
const isLinkFailedTooltipOpen = ref(false);

const isLinkButtonBlocked = ref(false);
const linkButtonBlockedTime = ref(0);
const tooltipTimeoutId = ref<any>("");

const showCopyMessage = () => {
  clearTimeout(tooltipTimeoutId.value);
  isLinkFailedTooltipOpen.value = false;
  isLinkSuccessTooltipOpen.value = true;
  tooltipTimeoutId.value = setTimeout(() => {
    isLinkSuccessTooltipOpen.value = false;
  }, 4000);

  linkButtonBlockedTime.value = 60;
  isLinkButtonBlocked.value = true;
  const intervalId = setInterval(() => {
    linkButtonBlockedTime.value--;
  }, 1000);
  setTimeout(() => {
    isLinkButtonBlocked.value = false;
    clearInterval(intervalId);
  }, 60000);
};

const showFailedMessage = () => {
  isLinkSuccessTooltipOpen.value = false;
  isLinkFailedTooltipOpen.value = true;
  tooltipTimeoutId.value = setTimeout(() => {
    isLinkFailedTooltipOpen.value = false;
  }, 4000);
};

const copyLink = () => {
  if (isLinkButtonBlocked.value) {
    showFailedMessage();
    return;
  }

  try {
    userStore.sendRefLink();
  } catch (e) {
    console.error(e);
  }
  if (!balanceAndLink.value?.ref_link) {
    return console.error("Referral link is not defined");
  }
  if (navigator.clipboard) {
    console.log("navigator.clipboard exist");
    navigator.clipboard
      .writeText(balanceAndLink.value?.ref_link)
      .then(() => {
        console.log("Текст скопирован в буфер обмена!");
        showCopyMessage();
      })
      .catch((err) => {
        console.error("Ошибка при копировании текста: ", err);
      });
  } else {
    console.log("navigator.clipboard not exist");

    // Альтернативный метод для старых браузеров
    fallbackCopyText();
  }
};
function fallbackCopyText() {
  if (!balanceAndLink.value?.ref_link) {
    return console.error("Referral link is not defined");
  }
  const textArea = document.createElement("textarea");
  textArea.value = balanceAndLink.value?.ref_link;
  document.body.appendChild(textArea);
  textArea.select();
  try {
    document.execCommand("copy");
    console.log("Текст скопирован в буфер обмена!");
    showCopyMessage();
  } catch (err) {
    console.error("Ошибка при копировании текста: ", err);
  }
  document.body.removeChild(textArea);
}

onMounted(() => {
  if (userId.value) userStore.fetchData(userId.value);
});
watch(userId, (value) => {
  if (value) {
    userStore.fetchData(value);
  }
});
</script>

<style></style>
