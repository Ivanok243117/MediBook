const db = {
  specialties: ['Cardiología', 'Dermatología', 'Pediatría'],
  doctors: [
    { id: 1, name: 'Dra. Gómez', specialty: 'Cardiología' },
    { id: 2, name: 'Dr. Pérez', specialty: 'Dermatología' },
    { id: 3, name: 'Dra. Ruiz', specialty: 'Pediatría' }
  ],
  slots: [],
  reservations: JSON.parse(localStorage.getItem('reservations')) || []
}

// 🔧 Generar automáticamente 30 horarios
let idCounter = 1
for (let h = 9; h < 19; h++) {
  db.slots.push({ id: idCounter++, doctorId: 1, datetime: `2025-12-10 ${h}:00` })
}
for (let h = 9; h < 19; h++) {
  db.slots.push({ id: idCounter++, doctorId: 2, datetime: `2025-12-11 ${h}:00` })
}
for (let h = 9; h < 19; h++) {
  db.slots.push({ id: idCounter++, doctorId: 3, datetime: `2025-12-12 ${h}:00` })
}

// 🔧 Guardar reservas en localStorage
const saveReservations = () => {
  localStorage.setItem('reservations', JSON.stringify(db.reservations))
}

export const api = {
  listSpecialties: async () => db.specialties,
  listDoctorsBySpecialty: async (specialty) =>
    db.doctors.filter(d => d.specialty === specialty),
  listAvailableSlots: async (doctorId) =>
    db.slots.filter(s => s.doctorId === doctorId && !db.reservations.find(r => r.slotId === s.id)),
  reserve: async ({ patientId, doctorId, slotId }) => {
    const exists = db.reservations.find(r => r.slotId === slotId)
    if (exists) throw new Error('Horario no disponible')
    db.reservations.push({ patientId, doctorId, slotId })
    saveReservations()
  },
  cancelReservation: async (slotId, patientId) => {
    const index = db.reservations.findIndex(r => r.slotId === slotId && r.patientId === patientId)
    if (index === -1) throw new Error('No se encontró la reserva')
    db.reservations.splice(index, 1)
    saveReservations()
  },
  notifications: async (user) => {
    if (user.role === 'admin') {
      return db.reservations.map(r => {
        const doc = db.doctors.find(d => d.id === r.doctorId)
        const slot = db.slots.find(s => s.id === r.slotId)
        return { text: `Paciente ${r.patientId} tiene cita con ${doc.name} (${doc.specialty}) el ${slot.datetime}` }
      })
    } else {
      return db.reservations
        .filter(r => r.patientId === user.id)
        .map(r => {
          const doc = db.doctors.find(d => d.id === r.doctorId)
          const slot = db.slots.find(s => s.id === r.slotId)
          return { text: `Tu cita con ${doc.name} (${doc.specialty}) es el ${slot.datetime}`, slotId: r.slotId }
        })
    }
  }
}