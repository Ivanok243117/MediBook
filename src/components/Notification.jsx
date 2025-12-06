import { useEffect, useState } from 'react'
import useAuthStore from '../store/authStore'
import { api } from '../services/api'

export default function Notification() {
  const { user } = useAuthStore()
  const [messages, setMessages] = useState([])

  useEffect(() => {
    if (user) api.notifications(user).then(setMessages)
  }, [user])

  const cancel = async (slotId) => {
    try {
      await api.cancelReservation(slotId, user.id)
      const updated = await api.notifications(user)
      setMessages(updated)
    } catch (e) {
      alert('❌ ' + e.message)
    }
  }

  if (!user) return null
  if (messages.length === 0) return <div className="card"><p>No hay notificaciones.</p></div>

  return (
    <div className="card">
      <h2>Notificaciones</h2>
      <ul>
        {messages.map((msg, i) => (
          <li key={i}>
            {msg.text}
            {user.role === 'patient' && msg.slotId && (
              <button onClick={() => cancel(msg.slotId)} style={{ marginLeft: '10px' }}>
                Cancelar
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}