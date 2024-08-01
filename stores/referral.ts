import { defineStore } from 'pinia'
import type { Option } from '~/components/dynamic/Select.vue'

type Network = {
  network: string
}

export const useMyReferralStore = defineStore({
  id: 'myRefferalStore',
  state: () => ({
    network: null as Network | null,
    withdrawalAmount: 0 as number,
    networkList: null as Network[] | null,
    currentWallet: null as Option | null,
    saveNewWallet: true as boolean,
    currentCard: null as Option | null,
    saveNewCard: true as boolean,
    withdrawalMethodForBank: "На карту",
    withdrawalMethodForWallet: "Крипта",
    currentWithdrawalType: { name: 'Криптовалюта (USDT)' } as Option | null,
    withdrawalOptions: [
      { name: 'Банковская карта (RUB)' },
      { name: 'Криптовалюта (USDT)' }
    ] as Option[]

  }),
  actions: {
    async getNetworks() {
      const networks = await $fetch(BASE_URL + 'crypto-networks-list')
      this.networkList = networks as Network[]
    }
  }
})
