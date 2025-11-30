import { defineStore } from 'pinia';

export const useCookieStore = defineStore('cookie', {
  state: () => ({
    consentGiven: true,
    isOpen: false,
  }),
  actions: {
    acceptCookies() {
      this.consentGiven = true;
      this.isOpen = false;
    },
    declineCookies() {
      this.consentGiven = false;
      this.isOpen = false;
    },
  },
  persist: true,  // O estado será persistido localmente
});
