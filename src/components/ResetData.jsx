export default function ResetData() {
  const reset = () => {
    localStorage.removeItem('users')
    localStorage.removeItem('reservations')
    alert('✅ Datos borrados. El sistema está limpio.')
    window.location.reload() // refresca la app
  }

  return (
    <div className="card">
      <h2>Resetear sistema</h2>
      <button onClick={reset} style={{ background: '#dc3545', color: 'white' }}>
        Borrar usuarios y reservas
      </button>
    </div>
  )
}