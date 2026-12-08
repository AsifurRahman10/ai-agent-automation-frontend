import api from '@/api'

const login = async (token) => {
  const response = await api.post('/auth/login', { token })
  return response.data
}

const logout = async () => {
  try {
    const response = await api.post('/auth/logout')
    return response.data
  } catch (error) {
    console.log(error)
  }
}

export { login, logout }
