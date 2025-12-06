import { useEffect, useState } from 'react'
import { api } from '../services/api'

export default function Stats() {
  const [stats, setStats] = useState({})

  useEffect(() => {
    api.notifications({ role: 'admin' }).then(res => {
      const counts = {}
      res.forEach(msg => {
        const doctor = msg.text.split(' con ')[1].split(' ')[0]
        counts[doctor] = (counts[doctor] || 0) + 1
      })
      setStats(counts)
    })
  }, [])

  return (
    <div className="card">
      <h2>Estadísticas</h2>
      {Object.keys(stats).length === 0 ? (
        <p>No hay datos disponibles.</p>
      ) : (
        <ul>
          {Object.entries(stats).map(([doctor, count]) => (
            <li key={doctor}>{doctor}: {count} reservas</li>
          ))}
        </ul>
      )}
    </div>
  )
}