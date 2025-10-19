<template>
  <form @submit.prevent="handleSubmit" class="form">
    <div class="form-group">
      <label for="email" class="form-label">Email</label>
      <div class="input-container">
        <input
          id="email"
          v-model="form.email"
          type="email"
          class="form-input"
          :class="{ 'form-input-error': errors.email }"
          placeholder="your@email.com"
        />
        <div class="input-icon">📧</div>
      </div>
      <p v-if="errors.email" class="error-message">{{ errors.email }}</p>
    </div>

    <div class="form-group">
      <label for="password" class="form-label">Пароль</label>
      <div class="input-container">
        <input
          id="password"
          v-model="form.password"
          type="password"
          class="form-input"
          :class="{ 'form-input-error': errors.password }"
          placeholder="••••••"
        />
        <div class="input-icon">🔒</div>
      </div>
      <p v-if="errors.password" class="error-message">{{ errors.password }}</p>
      <div class="password-strength" v-if="form.password">
        <div class="strength-bar" :class="getPasswordStrength().class"></div>
        <span class="strength-text">{{ getPasswordStrength().text }}</span>
      </div>
    </div>

    <div class="form-group">
      <label for="confirmPassword" class="form-label">Повтор пароля</label>
      <div class="input-container">
        <input
          id="confirmPassword"
          v-model="form.confirmPassword"
          type="password"
          class="form-input"
          :class="{ 
            'form-input-error': errors.confirmPassword,
            'form-input-success': form.confirmPassword && form.password === form.confirmPassword
          }"
          placeholder="••••••"
        />
        <div class="input-icon">🔒</div>
        <div v-if="form.confirmPassword && form.password === form.confirmPassword" class="input-success">✅</div>
      </div>
      <p v-if="errors.confirmPassword" class="error-message">{{ errors.confirmPassword }}</p>
    </div>

    <button
      type="submit"
      :disabled="isSubmitting"
      class="submit-button"
      :class="{ 'submit-button-loading': isSubmitting }"
    >
      <span v-if="!isSubmitting">Создать аккаунт</span>
      <span v-else class="button-loading">
        <div class="spinner"></div>
        Регистрация...
      </span>
    </button>

    <div v-if="message" class="message" :class="messageType === 'success' ? 'message-success' : 'message-error'">
      <div class="message-icon">
        {{ messageType === 'success' ? '✅' : '❌' }}
      </div>
      {{ message }}
    </div>
  </form>
</template>

<script setup>
import { ref, reactive, watch } from 'vue'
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

// Валидация email
const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Проверка сложности пароля
const getPasswordStrength = () => {
  if (!form.password) return { class: '', text: '' }
  
  let strength = 0
  if (form.password.length >= 6) strength++
  if (form.password.match(/[a-z]+/)) strength++
  if (form.password.match(/[A-Z]+/)) strength++
  if (form.password.match(/[0-9]+/)) strength++
  if (form.password.match(/[!@#$%^&*(),.?":{}|<>]+/)) strength++

  const strengthMap = {
    1: { class: 'strength-weak', text: 'Слабый' },
    2: { class: 'strength-medium', text: 'Средний' },
    3: { class: 'strength-good', text: 'Хороший' },
    4: { class: 'strength-strong', text: 'Надежный' },
    5: { class: 'strength-strong', text: 'Очень надежный' }
  }

  return strengthMap[strength] || { class: 'strength-weak', text: 'Очень слабый' }
}

const validateForm = () => {
  errors.value = {}

  // Email validation
  if (!form.email) {
    errors.value.email = 'Email обязателен'
  } else if (!validateEmail(form.email)) {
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

// Автоматическая валидация при вводе
watch(() => form.email, () => {
  if (form.email && errors.value.email) {
    if (!validateEmail(form.email)) {
      errors.value.email = 'Введите корректный email'
    } else {
      delete errors.value.email
    }
  }
})

watch(() => form.password, () => {
  if (form.password && errors.value.password) {
    if (form.password.length < 6) {
      errors.value.password = 'Пароль должен быть не менее 6 символов'
    } else {
      delete errors.value.password
    }
  }
  
  if (form.confirmPassword && errors.value.confirmPassword) {
    if (form.password !== form.confirmPassword) {
      errors.value.confirmPassword = 'Пароли не совпадают'
    } else {
      delete errors.value.confirmPassword
    }
  }
})

watch(() => form.confirmPassword, () => {
  if (form.confirmPassword && errors.value.confirmPassword) {
    if (form.password !== form.confirmPassword) {
      errors.value.confirmPassword = 'Пароли не совпадают'
    } else {
      delete errors.value.confirmPassword
    }
  }
})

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

<style scoped>
.form {
  space-y: 24px;
}

.form-group {
  margin-bottom: 24px;
}

.form-label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #374151;
  font-size: 0.9rem;
}

.input-container {
  position: relative;
}

.form-input {
  width: 100%;
  padding: 12px 16px 12px 48px;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  font-size: 1rem;
  transition: all 0.3s ease;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
}

.form-input:focus {
  outline: none;
  border-color: #667eea;
  background: rgba(255, 255, 255, 0.95);
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  transform: translateY(-2px);
}

.form-input-error {
  border-color: #ef4444;
  background: rgba(239, 68, 68, 0.05);
}

.form-input-error:focus {
  border-color: #ef4444;
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
}

.form-input-success {
  border-color: #10b981;
  background: rgba(16, 185, 129, 0.05);
}

.form-input-success:focus {
  border-color: #10b981;
  box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1);
}

.input-icon {
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 1.1rem;
}

.input-success {
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 1.1rem;
}

.error-message {
  margin-top: 6px;
  font-size: 0.85rem;
  color: #ef4444;
  display: flex;
  align-items: center;
  gap: 4px;
}

.password-strength {
  margin-top: 8px;
}

.strength-bar {
  height: 4px;
  border-radius: 2px;
  margin-bottom: 4px;
  transition: all 0.3s ease;
}

.strength-weak {
  width: 25%;
  background: linear-gradient(90deg, #ef4444, #f87171);
}

.strength-medium {
  width: 50%;
  background: linear-gradient(90deg, #f59e0b, #fbbf24);
}

.strength-good {
  width: 75%;
  background: linear-gradient(90deg, #3b82f6, #60a5fa);
}

.strength-strong {
  width: 100%;
  background: linear-gradient(90deg, #10b981, #34d399);
}

.strength-text {
  font-size: 0.75rem;
  color: #6b7280;
  display: block;
  text-align: right;
}

.submit-button {
  width: 100%;
  padding: 14px 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.submit-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(102, 126, 234, 0.3);
}

.submit-button:active {
  transform: translateY(0);
}

.submit-button:disabled {
  opacity: 0.7;
  cursor: not-allowed;
  transform: none;
}

.submit-button-loading {
  pointer-events: none;
}

.button-loading {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.spinner {
  width: 16px;
  height: 16px;
  border: 2px solid transparent;
  border-top: 2px solid white;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.message {
  padding: 12px 16px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.9rem;
  animation: slideIn 0.3s ease-out;
}

.message-success {
  background: rgba(34, 197, 94, 0.1);
  color: #16a34a;
  border: 1px solid rgba(34, 197, 94, 0.2);
}

.message-error {
  background: rgba(239, 68, 68, 0.1);
  color: #dc2626;
  border: 1px solid rgba(239, 68, 68, 0.2);
}

.message-icon {
  font-size: 1.1rem;
}

/* Анимация появления */
@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(-10px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}
</style>