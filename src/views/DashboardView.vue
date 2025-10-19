<template>
  <div class="dashboard-container">
    <div class="dashboard-background">
      <div class="floating-card"></div>
      <div class="floating-card"></div>
      <div class="floating-card"></div>
    </div>
    
    <div class="dashboard-card fade-in">
      <div class="dashboard-header">
        <div class="user-avatar">
          {{ userInitial }}
        </div>
        <h1>Добро пожаловать!</h1>
        <p class="user-email">{{ authStore.user?.email }}</p>
      </div>

      <div class="dashboard-content">
        <div class="welcome-message">
          <div class="welcome-icon">🎉</div>
          <h2>Вы успешно вошли в систему</h2>
          <p>Теперь у вас есть доступ к вашему личному кабинету</p>
        </div>

        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon">⚡</div>
            <h3>Быстрый старт</h3>
            <p>Начните использовать все возможности платформы</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">🔒</div>
            <h3>Безопасность</h3>
            <p>Ваши данные надежно защищены</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">🎯</div>
            <h3>Простота</h3>
            <p>Интуитивно понятный интерфейс</p>
          </div>
        </div>
      </div>

      <button
        @click="handleLogout"
        class="logout-button"
      >
        <span>Выйти</span>
        <div class="logout-icon">🚪</div>
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../store/auth'

const router = useRouter()
const authStore = useAuthStore()

const userInitial = computed(() => {
  return authStore.user?.email?.charAt(0).toUpperCase() || 'U'
})

const handleLogout = () => {
  authStore.logout()
  router.push('/login')
}
</script>

<style scoped>
.dashboard-container {
  min-height: 100vh;
  padding: 40px 20px;
  position: relative;
  overflow: hidden;
}

.dashboard-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
}

.floating-card {
  position: absolute;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  animation: float 8s ease-in-out infinite;
}

.floating-card:nth-child(1) {
  width: 200px;
  height: 200px;
  top: 10%;
  left: 5%;
  animation-delay: 0s;
}

.floating-card:nth-child(2) {
  width: 150px;
  height: 150px;
  top: 60%;
  right: 10%;
  animation-delay: -2s;
}

.floating-card:nth-child(3) {
  width: 100px;
  height: 100px;
  bottom: 20%;
  left: 15%;
  animation-delay: -4s;
}

.dashboard-card {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 48px;
  max-width: 800px;
  margin: 0 auto;
  box-shadow: 
    0 25px 50px rgba(0, 0, 0, 0.15),
    0 0 0 1px rgba(255, 255, 255, 0.3);
  border: 1px solid rgba(255, 255, 255, 0.4);
  position: relative;
  z-index: 1;
}

.dashboard-header {
  text-align: center;
  margin-bottom: 48px;
}

.user-avatar {
  width: 80px;
  height: 80px;
  margin: 0 auto 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  font-weight: 700;
  color: white;
  box-shadow: 0 10px 25px rgba(102, 126, 234, 0.3);
}

.dashboard-header h1 {
  font-size: 2.5rem;
  font-weight: 700;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 8px;
}

.user-email {
  color: #6b7280;
  font-size: 1.1rem;
}

.dashboard-content {
  margin-bottom: 40px;
}

.welcome-message {
  text-align: center;
  margin-bottom: 40px;
  padding: 30px;
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);
  border-radius: 20px;
  border: 1px solid rgba(102, 126, 234, 0.2);
}

.welcome-icon {
  font-size: 3rem;
  margin-bottom: 16px;
  animation: bounce 2s infinite;
}

.welcome-message h2 {
  font-size: 1.5rem;
  font-weight: 600;
  color: #374151;
  margin-bottom: 8px;
}

.welcome-message p {
  color: #6b7280;
  font-size: 1rem;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-top: 30px;
}

.feature-card {
  padding: 24px;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 16px;
  text-align: center;
  border: 1px solid rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
}

.feature-icon {
  font-size: 2rem;
  margin-bottom: 12px;
}

.feature-card h3 {
  font-size: 1.1rem;
  font-weight: 600;
  color: #374151;
  margin-bottom: 8px;
}

.feature-card p {
  color: #6b7280;
  font-size: 0.9rem;
  line-height: 1.4;
}

.logout-button {
  width: 100%;
  padding: 16px 24px;
  background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.logout-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(239, 68, 68, 0.3);
}

.logout-button:active {
  transform: translateY(0);
}

.logout-icon {
  font-size: 1.1rem;
}

/* Адаптивность */
@media (max-width: 768px) {
  .dashboard-card {
    padding: 32px 24px;
    margin: 20px;
  }

  .dashboard-header h1 {
    font-size: 2rem;
  }

  .features-grid {
    grid-template-columns: 1fr;
  }

  .welcome-message {
    padding: 20px;
  }
}

@media (max-width: 480px) {
  .dashboard-container {
    padding: 20px 10px;
  }

  .dashboard-card {
    padding: 24px 16px;
  }

  .dashboard-header h1 {
    font-size: 1.75rem;
  }

  .user-avatar {
    width: 60px;
    height: 60px;
    font-size: 1.5rem;
  }
}
</style>