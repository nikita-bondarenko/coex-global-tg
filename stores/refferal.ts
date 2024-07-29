import { defineStore } from 'pinia'

type Network = {
  network: string
}

export const useMyRefferalStore = defineStore({
  id: 'myRefferalStore',
  state: () => ({
    network: null as Network | null,
    withdrawalAmount: null as number | null,
    networkList: null as Network[] | null
  }),
  actions: {
    async getNetworks() {
      const networks = await $fetch(BASE_URL + 'crypto-networks-list')
      this.networkList = networks as Network[]
    }
  }
})
