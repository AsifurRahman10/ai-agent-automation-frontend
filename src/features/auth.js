import api from '@/api'

const login = async (token) => {
  try {
    const response = await api.post('/auth/login', { token })
    console.log(response)
    return response.data
  } catch (error) {
    console.log(error)
  }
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
