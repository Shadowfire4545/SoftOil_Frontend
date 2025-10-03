import { defineStore } from 'pinia'

interface User {
  id: number
  email: string
}

interface AuthState {
  user: User | null
  token: string | null
}

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => ({
    user: null,
    token: null
  }),
  actions: {
    async login(email: string, password: string) {
      const { $api }: any = useNuxtApp()
      try {
        const res = await $api.post('/auth/login', { email, password })
        this.token = res.data.token
        this.user = res.data.user
        if (this.token) localStorage.setItem('token', this.token)
      } catch (error) {
        throw new Error('Login failed') 
      }
    },
    logout() {
      this.user = null
      this.token = null
      localStorage.removeItem('token')
      navigateTo('/login')
    },
    loadToken() {
      const saved = localStorage.getItem('token')
      if (saved) {
        this.token = saved
      }
    }
  }
})