import { useMyReferralStore } from "./referral";
import { defineStore } from "pinia";

export type BalanceAndLink = {
  profit_not_paid: number;
  profit_all_time: number;
  output_status: boolean;
  ref_link: string;
};
export type Transaction = {
  created_at: string;
  price: string;
  title: string;
  username: string;
};

export type Wallet = {
  wallet: string;
  withdrawal_method: string;
};

export type UserInfo = {
  status_ref:	boolean;
  personal_manager:	string;
  }

export const useMyUserStore = defineStore({
  id: "myUserStore",
  state: () => ({
    userId: null as number | null,
    balanceAndLink: null as BalanceAndLink | null,
    wallets: null as Wallet[] | null,
    history: null as Transaction[] | null,
    userInfo: null as UserInfo | null,
    VIP: null as boolean | null
  }),
  actions: {
    sendRefLink() {
      if (!this.userId) throw Error("userId is not defined")
      return $fetch(BASE_URL + "send-ref-link/", {
        method: "POST",
        body: {
          user_id: this.userId,
        },
      });
    },
    setUserId(id: number) {
      this.userId = id;
    },
    async fetchData(userId: number) {
      const userInfo = () => $fetch(BASE_URL + `get-info-user/?user_id=${userId}`);
      const linkAndBalance = () =>
        $fetch(BASE_URL + "info-ref-user/", {
          method: "POST",
          body: {
            user_id: userId,
          },
        });

      const lastTransactions = () =>
        $fetch(BASE_URL + "user-balance/last/", {
          method: "POST",
          body: {
            user_id: userId,
          },
        });
      const walletsFetching = () =>
        $fetch(BASE_URL + "user-wallets/", {
          method: "POST",
          body: {
            user_id: userId,
          },
        });
      //@ts-ignore
      const [userData, balanceAndLink, history, wallets]: [
        UserInfo,
        BalanceAndLink,
        Transaction[],
        Wallet[]
      ] = await Promise.all([
        userInfo(),
        linkAndBalance(),
        lastTransactions(),
        walletsFetching(),
      ]);
      this.balanceAndLink = balanceAndLink ;
      this.wallets = wallets;
      this.history = history;
      this.userInfo = userData;
      console.log(userData)
      this.VIP = !!userData.personal_manager
      const referralStore = useMyReferralStore();
      const { withdrawalAmount } = storeToRefs(referralStore);
      withdrawalAmount.value = useRoundAmout(balanceAndLink.profit_not_paid, 2);
    },
  },
});
