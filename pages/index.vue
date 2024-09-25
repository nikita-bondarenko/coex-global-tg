<template>
  <PageBox>
    <div class="flex flex-col gap-[20px]">
      <img
        class="w-full rounded-[10px]"
        src="/img/webp/global-mobile.webp"
        alt="Логотип"
      />
      <div class="max-w-[200px] mx-auto">
        <TextHeading class="text-center mb-[5px]">COEX Global</TextHeading>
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
            :class="{'mt-[10px]': !!button.isApart}"
              @click.prevent="button.callback && button.callback()"
              :is-first-item="key === 0 || !!button.isApart"
              :is-last-item="
                key === buttonGroup.buttons.length - 1 || !!button.isApart || !!buttonGroup.buttons[key + 1]?.isApart
              "
              v-for="(button, key) in buttonGroup.buttons"
              :key="key"
              :to="button.link"
              >{{ button.text }}
            </ButtonNav>
          </nav>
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
    callback?: () => void;
    isApart?: boolean;
  }[];
  remark?: string;
};

const store = useMyUserStore();
const { VIP, userInfo } = storeToRefs(store);

const pageContent: NavGroup[] = reactive([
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
        callback: goToOperator,
        isApart: true
      },
    ],
    remark:
      "Вызов оператора переведёт вас на начальное окно чат бота “COEX Exchange Bot”.",
  },
  {
    title: "Дополнительно",
    buttons: [
      {
        text: "Зарабатывай вместе с COEX",
        link: "/earn-together",
      },
      { text: "FAQ", link: "/faq" },
    ],
  },
]);

watch(
  () => userInfo.value,
  (value) => {
    if (value && value.status_ref) {
      pageContent[pageContent.length - 1] = {
        title: "Дополнительно",
        buttons: [
          {
            text: "Реферальная программа",
            link: "/referral-program",
          },
          { text: "FAQ", link: "/faq" },
        ],
      };
    }
  },
  { immediate: true }
);
const clickPersonalManager = () => {
  
  window.location.replace(userInfo.value?.personal_manager || "");
};
watch(
  () => VIP.value,
  (value) => {
    if (value) {
      pageContent[1] = {
        title: "Операции",
        buttons: [
          { text: "Начать обмен", link: "/order" },
          {
            text: "История обменов",
            link: "/story",
          },
          {
            text: "Связаться с личным менеджером",
            link: undefined,
            callback: clickPersonalManager,
          },
          {
            text: "Вызов оператора",
            link: undefined,
            callback: goToOperator,
            isApart: true
          },
        ],
        remark:
          "Вызов оператора переведёт вас на начальное окно чат бота “COEX Exchange Bot”.",
      };
    }
  },  { immediate: true }
);


</script>

<style></style>
