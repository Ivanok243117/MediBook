import { useEffect, useState } from 'react'
import useAuthStore from '../store/authStore'
import { api } from '../services/api'
import Notification from '../components/Notification'

export default function Reserve() {
  const { user } = useAuthStore()

  if (!user) {
    return (
      <div className="card">
        <h2>Reservar cita</h2>
        <p>⚠️ Sesión no iniciada. Por favor inicia sesión.</p>
      </div>
    )
  }

  const [specialty, setSpecialty] = useState('')
  const [specialties, setSpecialties] = useState([])
  const [doctors, setDoctors] = useState([])
  const [doctorId, setDoctorId] = useState(null)
  const [slots, setSlots] = useState([])
  const [message, setMessage] = useState('')

  useEffect(() => {
    api.listSpecialties().then(setSpecialties)
  }, [])

  useEffect(() => {
    if (!specialty) return
    api.listDoctorsBySpecialty(specialty).then(setDoctors)
  }, [specialty])

  useEffect(() => {
    if (!doctorId) return
    api.listAvailableSlots(doctorId).then(setSlots)
  }, [doctorId])

  const reserve = async (slotId) => {
    try {
      await api.reserve({ patientId: user.id, doctorId, slotId })
      setMessage('✅ Cita confirmada')
      const updated = await api.listAvailableSlots(doctorId)
      setSlots(updated)
    } catch (e) {
      setMessage('❌ ' + e.message)
    }
  }

  return (
    <div className="card">
      <h2>Reservar cita</h2>

      <label>Especialidad</label>
      <select value={specialty} onChange={e => setSpecialty(e.target.value)}>
        <option value="">Selecciona</option>
        {specialties.map(s => <option key={s} value={s}>{s}</option>)}
      </select>

      {specialty && (
        <>
          <label>Médico</label>
          <select value={doctorId || ''} onChange={e => setDoctorId(Number(e.target.value))}>
            <option value="">Selecciona</option>
            {doctors.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
        </>
      )}

      {doctorId && (
        <>
          <h3>Horarios disponibles</h3>
          <div className="grid">
            {slots.map(s => (
              <button key={s.id} className="slot" onClick={() => reserve(s.id)}>
                {s.datetime}
              </button>
            ))}
            {slots.length === 0 && <p>No hay horarios disponibles.</p>}
          </div>
        </>
      )}

      {message && <p style={{ marginTop: '1em' }}>{message}</p>}

      <Notification />
    </div>
  )
}