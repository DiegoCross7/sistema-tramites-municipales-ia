import { useState, useEffect } from 'react'
import axios from 'axios'
import { FileText, MessageSquare, Bot, RefreshCw } from 'lucide-react'

function Dashboard() {
  const [estadisticas, setEstadisticas] = useState(null)
  const [tramites, setTramites] = useState([])
  const [cargando, setCargando] = useState(true)

  const cargarDatos = async () => {
    setCargando(true)
    try {
      const [statsRes, tramitesRes] = await Promise.all([
        axios.get('http://localhost:5000/api/estadisticas'),
        axios.get('http://localhost:5000/api/tramites?limite=10')
      ])

      setEstadisticas(statsRes.data)
      setTramites(tramitesRes.data)
    } catch (error) {
      console.error('Error al cargar datos:', error)
    } finally {
      setCargando(false)
    }
  }

  useEffect(() => {
    cargarDatos()
  }, [])

  if (cargando) {
    return <div className="loading">Cargando datos</div>
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2 style={{ color: '#667eea' }}>📊 Panel de Control</h2>
        <button className="btn-secondary" onClick={cargarDatos}>
          <RefreshCw size={16} style={{ marginRight: '0.5rem', display: 'inline-block' }} />
          Actualizar
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <FileText size={32} style={{ marginBottom: '1rem' }} />
          <h3>{estadisticas?.total_tramites || 0}</h3>
          <p>Trámites Registrados</p>
        </div>

        <div className="stat-card">
          <MessageSquare size={32} style={{ marginBottom: '1rem' }} />
          <h3>{estadisticas?.total_conversaciones || 0}</h3>
          <p>Conversaciones</p>
        </div>

        <div className="stat-card">
          <Bot size={32} style={{ marginBottom: '1rem' }} />
          <h3>{estadisticas?.total_rpa || 0}</h3>
          <p>Procesos RPA</p>
        </div>
      </div>

      <div className="card">
        <h3 style={{ color: '#667eea', marginBottom: '1rem' }}>Trámites Recientes</h3>
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Tipo</th>
                <th>Nombre</th>
                <th>Email</th>
                <th>Estado</th>
                <th>Fecha</th>
              </tr>
            </thead>
            <tbody>
              {tramites.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', padding: '2rem', color: '#999' }}>
                    No hay trámites registrados
                  </td>
                </tr>
              ) : (
                tramites.map((tramite) => (
                  <tr key={tramite.id}>
                    <td>{tramite.id}</td>
                    <td>{tramite.tipo}</td>
                    <td>{tramite.nombre}</td>
                    <td>{tramite.email}</td>
                    <td>
                      <span className={`badge badge-${tramite.estado}`}>
                        {tramite.estado}
                      </span>
                    </td>
                    <td>{new Date(tramite.fecha_registro).toLocaleString('es-ES')}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
