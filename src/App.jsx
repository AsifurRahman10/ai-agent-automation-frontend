import Home from '@/pages/Home'
import Login from '@/pages/Login'
import useUserStore from '@/store/userStore'
import { useEffect } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

function App() {
  const user = useUserStore((state) => state.user)
  useEffect(() => {
    if (user) {
    }
  }, [])
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route
            path='/'
            element={<Home />}
          />
          <Route
            path='/login'
            element={<Login />}
          />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
