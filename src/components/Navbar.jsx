import { Link, useNavigate } from 'react-router-dom'
import useAuthStore from '../store/authStore'

export default function Navbar() {
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="navbar">
      <div className="brand">MediBook</div>
      <div className="links">
        <Link to="/login">Login</Link>
        <Link to="/register">Registro</Link>
        <Link to="/reserve">Reservar</Link>
        <Link to="/stats">Estadísticas</Link>
        <Link to="/reset">Reset</Link>
      </div>
      <div className="user-info">
        {user ? (
          <>
            <span>👤 {user.name} ({user.role})</span>
            <button onClick={handleLogout} className="logout-btn">Salir</button>
          </>
        ) : (
          <span>No conectado</span>
        )}
      </div>
    </nav>
  )
}