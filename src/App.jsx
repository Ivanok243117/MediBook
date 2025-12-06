import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Login from './pages/Login'
import Register from './pages/Register'
import Reserve from './pages/Reserve'
import Stats from './pages/Stats'
import NotFound from './pages/NotFound'
import ProtectedRoute from './components/ProtectedRoute'
import ResetData from './components/ResetData'

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/reserve" element={<ProtectedRoute><Reserve /></ProtectedRoute>} />
        <Route path="/stats" element={<ProtectedRoute adminOnly><Stats /></ProtectedRoute>} />
        <Route path="*" element={<NotFound />} />
        <Route path="/reset" element={<ResetData />} />
      </Routes>
    </>
  )
}