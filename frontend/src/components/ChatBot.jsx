import { useState, useEffect, useRef } from 'react'
import axios from 'axios'
import { Send } from 'lucide-react'

function ChatBot() {
  const [mensajes, setMensajes] = useState([])
  const [inputMensaje, setInputMensaje] = useState('')
  const [cargando, setCargando] = useState(false)
  const [sesionId] = useState(() => 'sesion_' + Date.now())
  const mensajesEndRef = useRef(null)

  useEffect(() => {
    const mensajeBienvenida = {
      tipo: 'bot',
      texto: '¡Bienvenido! Escribe "hola" para comenzar.'
    }
    setMensajes([mensajeBienvenida])
  }, [])

  useEffect(() => {
    mensajesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [mensajes])

  const enviarMensaje = async () => {
    if (!inputMensaje.trim() || cargando) return

    const nuevoMensaje = {
      tipo: 'user',
      texto: inputMensaje
    }

    setMensajes(prev => [...prev, nuevoMensaje])
    setInputMensaje('')
    setCargando(true)

    try {
      const response = await axios.post('http://localhost:5000/api/chat', {
        mensaje: inputMensaje,
        sesion_id: sesionId
      })

      const respuestaBot = {
        tipo: 'bot',
        texto: response.data.respuesta
      }

      setMensajes(prev => [...prev, respuestaBot])
    } catch (error) {
      const errorMensaje = {
        tipo: 'bot',
        texto: 'Error al conectar con el servidor. Por favor, verifica que el backend esté corriendo.'
      }
      setMensajes(prev => [...prev, errorMensaje])
    } finally {
      setCargando(false)
    }
  }

  const manejarEnter = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      enviarMensaje()
    }
  }

  return (
    <div className="chat-container">
      <div className="card">
        <h2 style={{ color: '#667eea', marginBottom: '1rem' }}>💬 Asistente Virtual</h2>
        
        <div className="chat-messages">
          {mensajes.map((mensaje, index) => (
            <div key={index} className={`message message-${mensaje.tipo}`}>
              <div className="message-content">
                {mensaje.texto}
              </div>
            </div>
          ))}
          {cargando && (
            <div className="message message-bot">
              <div className="message-content">
                Escribiendo...
              </div>
            </div>
          )}
          <div ref={mensajesEndRef} />
        </div>

        <div className="chat-input-container">
          <input
            type="text"
            className="chat-input"
            placeholder="Escribe tu mensaje aquí..."
            value={inputMensaje}
            onChange={(e) => setInputMensaje(e.target.value)}
            onKeyPress={manejarEnter}
            disabled={cargando}
          />
          <button
            className="btn-primary"
            onClick={enviarMensaje}
            disabled={cargando}
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default ChatBot
