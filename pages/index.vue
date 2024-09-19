<template>
  <PageBox>
    <div class="flex flex-col gap-[20px]">
      <img
        class="w-full mb-[20px] rounded-[10px]"
        src="/img/webp/bot.webp"
        alt="Логотип"
      />
      <div class="max-w-[200px] mx-auto">
        <TextHeading class="text-center mb-[5px]">COEX Exchange</TextHeading>
        <TextLight class="text-center"
          >Покупка и продажа криптовалюты по выгодному курсу
        </TextLight>
      </div>
      <div class="" v-for="(buttonGroup, index) in pageContent" :key="index">
        <TextBlock class="uppercase" v-if="buttonGroup.title">
          <TextLight>{{ buttonGroup.title }}</TextLight>
        </TextBlock>
        <div class="flex flex-col gap-[10px]">
          <nav>
            <ButtonNav
              @click.prevent="!button.link ? goToOperator() : ''"
              :is-first-item="key === 0"
              :is-last-item="key === buttonGroup.buttons.length - 1"
              v-for="(button, key) in buttonGroup.buttons"
              :key="key"
              :to="button.link"
              >{{ button.text }}
            </ButtonNav>
          </nav>
          <ButtonNav
            :to="userInfo?.personal_manager"
            v-if="index === 1 && VIP"
            @click.prevent="clickPersonalManager"
            :is-first-item="true"
            :is-last-item="true"
            >Связаться с личным менеджером
          </ButtonNav>
        </div>
        <TextBlock>
          <TextLight>{{ buttonGroup.remark }}</TextLight>
        </TextBlock>
      </div>
    </div>
  </PageBox>
</template>

<script lang="ts" setup>
type NavGroup = {
  title?: string;
  buttons: {
    text: string;
    link: string | undefined;
  }[];
  remark?: string;
};

const pageContent: NavGroup[] = [
  { buttons: [{ text: "Актуальные курсы", link: "/rates" }] },
  {
    title: "Операции",
    buttons: [
      { text: "Начать обмен", link: "/order" },
      {
        text: "История обменов",
        link: "/story",
      },
      {
        text: "Вызов оператора",
        link: undefined,
      },
    ],
    remark:
      "Вызов оператора переведёт вас на начальное окно чат бота “COEX Exchange Bot”.",
  },
  {
    title: "Дополнительно",
    buttons: [
      { text: "FAQ", link: "/faq" },
      {
        text: "Реферальная программа",
        link: "/referral-program",
      },
    ],
  },
];

const store = useMyUserStore();
const { VIP, userInfo } = storeToRefs(store);

const clickPersonalManager = () => {
  console.log('hi')
  window.location.replace(userInfo.value?.personal_manager || '')
};
</script>

<style></style>
