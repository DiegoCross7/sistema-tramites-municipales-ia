import { useState, useEffect } from 'react'
import axios from 'axios'
import { BarChart, Bar, PieChart, Pie, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, Cell, ResponsiveContainer } from 'recharts'

const COLORES = ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#43e97b', '#fa709a', '#fee140', '#30cfd0']

function GraficosInteractivos() {
  const [estadisticas, setEstadisticas] = useState(null)
  const [cargando, setCargando] = useState(true)

  const cargarEstadisticas = async () => {
    setCargando(true)
    try {
      const response = await axios.get('http://localhost:5000/api/estadisticas')
      setEstadisticas(response.data)
    } catch (error) {
      console.error('Error al cargar estadísticas:', error)
    } finally {
      setCargando(false)
    }
  }

  useEffect(() => {
    cargarEstadisticas()
    const intervalo = setInterval(cargarEstadisticas, 15000)
    return () => clearInterval(intervalo)
  }, [])

  if (cargando) {
    return <div className="loading">Cargando gráficos</div>
  }

  const datosPorTipo = estadisticas?.por_tipo || []
  const datosPorEstado = estadisticas?.por_estado || []
  const datosTendencia = estadisticas?.tendencia || []

  return (
    <div>
      <h2 style={{ color: '#667eea', marginBottom: '2rem' }}>📈 Gráficos Interactivos</h2>

      <div className="charts-grid">
        <div className="chart-card">
          <h3>Trámites por Tipo</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={datosPorTipo}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="tipo" angle={-45} textAnchor="end" height={120} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="cantidad" fill="#667eea" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Estado de Trámites</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={datosPorEstado}
                dataKey="cantidad"
                nameKey="estado"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
              >
                {datosPorEstado.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORES[index % COLORES.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card" style={{ gridColumn: 'span 2' }}>
          <h3>Tendencia Temporal</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={datosTendencia.reverse()}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="fecha" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="cantidad" stroke="#667eea" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card" style={{ marginTop: '2rem', textAlign: 'center', color: '#666' }}>
        <p>Los gráficos se actualizan automáticamente cada 15 segundos</p>
      </div>
    </div>
  )
}

export default GraficosInteractivos
