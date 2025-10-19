<template>
  <form @submit.prevent="handleSubmit" class="space-y-4">
    <div>
      <label for="email" class="block text-sm font-medium text-gray-700">Email</label>
      <input
        id="email"
        v-model="form.email"
        type="email"
        class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
        :class="{ 'border-red-500': errors.email }"
      />
      <p v-if="errors.email" class="mt-1 text-sm text-red-600">{{ errors.email }}</p>
    </div>

    <div>
      <label for="password" class="block text-sm font-medium text-gray-700">Пароль</label>
      <input
        id="password"
        v-model="form.password"
        type="password"
        class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
        :class="{ 'border-red-500': errors.password }"
      />
      <p v-if="errors.password" class="mt-1 text-sm text-red-600">{{ errors.password }}</p>
    </div>

    <div>
      <label for="confirmPassword" class="block text-sm font-medium text-gray-700">Повтор пароля</label>
      <input
        id="confirmPassword"
        v-model="form.confirmPassword"
        type="password"
        class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
        :class="{ 'border-red-500': errors.confirmPassword }"
      />
      <p v-if="errors.confirmPassword" class="mt-1 text-sm text-red-600">{{ errors.confirmPassword }}</p>
    </div>

    <button
      type="submit"
      :disabled="isSubmitting"
      class="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
    >
      {{ isSubmitting ? 'Регистрация...' : 'Зарегистрироваться' }}
    </button>

    <p v-if="message" class="text-center text-sm" :class="messageType === 'success' ? 'text-green-600' : 'text-red-600'">
      {{ message }}
    </p>
  </form>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../store/auth'

const router = useRouter()
const authStore = useAuthStore()

const form = reactive({
  email: '',
  password: '',
  confirmPassword: ''
})

const errors = ref({})
const isSubmitting = ref(false)
const message = ref('')
const messageType = ref('')

const validateForm = () => {
  errors.value = {}

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!form.email) {
    errors.value.email = 'Email обязателен'
  } else if (!emailRegex.test(form.email)) {
    errors.value.email = 'Введите корректный email'
  }

  // Password validation
  if (!form.password) {
    errors.value.password = 'Пароль обязателен'
  } else if (form.password.length < 6) {
    errors.value.password = 'Пароль должен быть не менее 6 символов'
  }

  // Confirm password validation
  if (!form.confirmPassword) {
    errors.value.confirmPassword = 'Повторите пароль'
  } else if (form.password !== form.confirmPassword) {
    errors.value.confirmPassword = 'Пароли не совпадают'
  }

  return Object.keys(errors.value).length === 0
}

const handleSubmit = async () => {
  if (!validateForm()) return

  isSubmitting.value = true
  message.value = ''

  const result = await authStore.register({
    email: form.email,
    password: form.password
  })

  if (result.success) {
    message.value = result.message
    messageType.value = 'success'
    setTimeout(() => {
      router.push('/login')
    }, 2000)
  } else {
    message.value = result.message
    messageType.value = 'error'
  }

  isSubmitting.value = false
}
</script>