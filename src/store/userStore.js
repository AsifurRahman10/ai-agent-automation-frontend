import { create } from 'zustand'

const useUserStore = create((set) => ({
  user: null,
  setUser: (user) =>
    set({
      user,
      isAuthenticated: !!user
    }),
  removeUser: () =>
    set({
      user: null,
      isAuthenticated: false
    })
}))

export default useUserStore
