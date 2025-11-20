import { useState } from 'react'
import axios from 'axios'
import { Play, Zap, CheckCircle, XCircle } from 'lucide-react'

function RPAMonitor() {
  const [tramiteId, setTramiteId] = useState('')
  const [tramitesIds, setTramitesIds] = useState('')
  const [logs, setLogs] = useState([])
  const [procesando, setProcesando] = useState(false)

  const procesarManual = async () => {
    if (!tramiteId.trim()) {
      alert('Por favor ingresa un ID de trámite')
      return
    }

    setProcesando(true)
    setLogs([])

    try {
      const response = await axios.post('http://localhost:5000/api/rpa/procesar', {
        tramite_id: parseInt(tramiteId)
      })

      if (response.data.logs) {
        setLogs(response.data.logs.map(log => ({
          ...log,
          tramite_id: response.data.tramite_id,
          timestamp: new Date().toLocaleString('es-ES')
        })))
      }
    } catch (error) {
      setLogs([{
        paso: 'Error',
        estado: 'error',
        detalle: error.response?.data?.error || 'Error al procesar el trámite',
        timestamp: new Date().toLocaleString('es-ES')
      }])
    } finally {
      setProcesando(false)
    }
  }

  const procesarAutomatico = async () => {
    if (!tramitesIds.trim()) {
      alert('Por favor ingresa IDs de trámites separados por comas')
      return
    }

    const ids = tramitesIds.split(',').map(id => parseInt(id.trim())).filter(id => !isNaN(id))

    if (ids.length === 0) {
      alert('No se encontraron IDs válidos')
      return
    }

    setProcesando(true)
    setLogs([])

    try {
      const response = await axios.post('http://localhost:5000/api/rpa/auto', {
        tramites_ids: ids
      })

      const todosLogs = []
      if (response.data.resultados) {
        response.data.resultados.forEach(resultado => {
          if (resultado.logs) {
            resultado.logs.forEach(log => {
              todosLogs.push({
                ...log,
                tramite_id: resultado.tramite_id,
                timestamp: new Date().toLocaleString('es-ES')
              })
            })
          }
        })
      }

      setLogs(todosLogs)
    } catch (error) {
      setLogs([{
        paso: 'Error',
        estado: 'error',
        detalle: error.response?.data?.error || 'Error al procesar los trámites',
        timestamp: new Date().toLocaleString('es-ES')
      }])
    } finally {
      setProcesando(false)
    }
  }

  return (
    <div>
      <h2 style={{ color: '#667eea', marginBottom: '2rem' }}>🤖 Monitor RPA</h2>

      <div className="card">
        <h3 style={{ color: '#667eea', marginBottom: '1rem' }}>Procesamiento Manual</h3>
        <div className="rpa-controls">
          <input
            type="number"
            className="rpa-input"
            placeholder="ID del trámite"
            value={tramiteId}
            onChange={(e) => setTramiteId(e.target.value)}
            disabled={procesando}
          />
          <button
            className="btn-primary"
            onClick={procesarManual}
            disabled={procesando}
          >
            <Play size={20} style={{ marginRight: '0.5rem' }} />
            Procesar Trámite
          </button>
        </div>
      </div>

      <div className="card">
        <h3 style={{ color: '#667eea', marginBottom: '1rem' }}>Procesamiento Automático</h3>
        <div className="rpa-controls">
          <input
            type="text"
            className="rpa-input"
            placeholder="IDs de trámites (separados por comas: 1,2,3)"
            value={tramitesIds}
            onChange={(e) => setTramitesIds(e.target.value)}
            disabled={procesando}
          />
          <button
            className="btn-primary"
            onClick={procesarAutomatico}
            disabled={procesando}
          >
            <Zap size={20} style={{ marginRight: '0.5rem' }} />
            Procesar Lote
          </button>
        </div>
      </div>

      {procesando && (
        <div className="card">
          <div className="loading">Procesando trámites, por favor espera</div>
        </div>
      )}

      {logs.length > 0 && (
        <div className="card">
          <h3 style={{ color: '#667eea', marginBottom: '1rem' }}>Logs de Procesamiento</h3>
          <div className="rpa-logs">
            {logs.map((log, index) => (
              <div key={index} className={`log-item ${log.estado}`}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  {log.estado === 'exitoso' ? (
                    <CheckCircle size={20} color="#28a745" />
                  ) : (
                    <XCircle size={20} color="#dc3545" />
                  )}
                  <h4>{log.paso}</h4>
                  {log.tramite_id && (
                    <span className="badge badge-completado" style={{ marginLeft: 'auto' }}>
                      Trámite #{log.tramite_id}
                    </span>
                  )}
                </div>
                <p>{log.detalle}</p>
                {log.timestamp && (
                  <p style={{ fontSize: '0.75rem', marginTop: '0.5rem', opacity: 0.7 }}>
                    {log.timestamp}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default RPAMonitor
