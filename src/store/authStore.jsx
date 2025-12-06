import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [users, setUsers] = useState([])

  // 🔧 Cargar usuarios desde localStorage al iniciar
  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem('users')) || []
    setUsers(storedUsers)
  }, [])

  const login = async (email, password) => {
    if (email === 'admin@medibook.com' && password === 'admin') {
      setUser({ id: 1, name: 'Admin', email, role: 'admin' })
      return
    }

    const existing = users.find(u => u.email === email)
    if (existing) {
      setUser(existing)
    } else {
      throw new Error('Usuario no registrado')
    }
  }

  const register = async (name, email, password) => {
    const newUser = {
      id: Date.now(), // ID único
      name,
      email,
      role: 'patient'
    }
    const updatedUsers = [...users, newUser]
    setUsers(updatedUsers)
    localStorage.setItem('users', JSON.stringify(updatedUsers))
    setUser(newUser)
  }

  const logout = () => setUser(null)

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export default function useAuthStore() {
  return useContext(AuthContext)
}