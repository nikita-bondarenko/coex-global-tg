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

export const useMyUserStore = defineStore({
  id: "myUserStore",
  state: () => ({
    userId: null as number | null,
    balanceAndLink: null as BalanceAndLink | null,
    wallets: null as Wallet[] | null,
    history: null as Transaction[] | null,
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
      const [balanceAndLink, history, wallets]: [
        BalanceAndLink,
        Transaction[],
        Wallet[]
      ] = await Promise.all([
        linkAndBalance(),
        lastTransactions(),
        walletsFetching(),
      ]);
      (this.balanceAndLink = balanceAndLink), (this.wallets = wallets);
      this.history = history;
      const referralStore = useMyReferralStore();
      const { withdrawalAmount } = storeToRefs(referralStore);
      withdrawalAmount.value = useRoundAmout(balanceAndLink.profit_not_paid, 2);
    },
  },
});
