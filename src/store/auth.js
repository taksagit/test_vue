import { defineStore } from 'pinia'
import { authAPI } from '../services/api'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: localStorage.getItem('token')
  }),

  getters: {
    isAuthenticated: (state) => !!state.token
  },

  actions: {
    async register(userData) {
      try {
        const response = await authAPI.register(userData)
        this.user = response.user
        this.token = response.token
        localStorage.setItem('token', response.token)
        return { success: true, message: 'Регистрация успешна' }
      } catch (error) {
        return { 
          success: false, 
          message: error.response?.data?.message || 'Ошибка регистрации' 
        }
      }
    },

    async login(credentials) {
      try {
        const response = await authAPI.login(credentials)
        this.user = response.user
        this.token = response.token
        localStorage.setItem('token', response.token)
        return { success: true, message: 'Добро пожаловать!' }
      } catch (error) {
        return { 
          success: false, 
          message: error.response?.data?.message || 'Ошибка входа' 
        }
      }
    },

    logout() {
      this.user = null
      this.token = null
      localStorage.removeItem('token')
    },

    initialize() {
      if (this.token) {
        // Здесь можно добавить проверку токена на сервере
        this.user = { email: localStorage.getItem('userEmail') }
      }
    }
  }
})