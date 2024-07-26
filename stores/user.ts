import { defineStore } from 'pinia'

export const useMyUserStore = defineStore({
  id: 'myUserStore',
  state: () => ({
    userId: null as number | null
   }),
  actions: {
    setUserId(id: number) {
      this.userId = id
    }
  }
})
