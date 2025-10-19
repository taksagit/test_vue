const users = JSON.parse(localStorage.getItem('users') || '[]')

export const mockAuthAPI = {
  register(userData) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const existingUser = users.find(user => user.email === userData.email)
        if (existingUser) {
          reject({ response: { data: { message: 'Пользователь с таким email уже существует' } } })
          return
        }

        const newUser = {
          id: Date.now(),
          email: userData.email,
          password: userData.password // В реальном приложении пароль должен хэшироваться
        }

        users.push(newUser)
        localStorage.setItem('users', JSON.stringify(users))

        resolve({
          user: { email: newUser.email },
          token: 'mock-jwt-token-' + Date.now()
        })
      }, 1000)
    })
  },

  login(credentials) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const user = users.find(u => u.email === credentials.email && u.password === credentials.password)
        if (!user) {
          reject({ response: { data: { message: 'Неверный email или пароль' } } })
          return
        }

        resolve({
          user: { email: user.email },
          token: 'mock-jwt-token-' + Date.now()
        })
      }, 1000)
    })
  }
}

// Экспортируем моковый API для использования в store
export const authAPI = mockAuthAPI
