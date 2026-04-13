import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: localStorage.getItem('token') || null
  }),
  getters: {
    isAuthenticated: (state) => !!state.token
  },
  actions: {
    login(user, token, rememberMe = true) {
      this.user = user
      this.token = token
      if (rememberMe) {
        localStorage.setItem('token', token)
      } else {
        sessionStorage.setItem('token', token)
      }
    },
    logout() {
      this.user = null
      this.token = null
      localStorage.removeItem('token')
      sessionStorage.removeItem('token')
    }
  }
})
