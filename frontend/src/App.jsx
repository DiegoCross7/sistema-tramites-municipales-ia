import { useState } from 'react'
import ChatBot from './components/ChatBot'
import Dashboard from './components/Dashboard'
import GraficosInteractivos from './components/GraficosInteractivos'
import RPAMonitor from './components/RPAMonitor'
import { MessageSquare, BarChart3, PieChart, Bot } from 'lucide-react'

function App() {
  const [tabActiva, setTabActiva] = useState('chatbot')

  return (
    <div className="app">
      <header className="header">
        <div className="container">
          <h1>🏛️ Sistema de Trámites Municipales con IA</h1>
          <p>Gestión inteligente de trámites con automatización RPA</p>
        </div>
      </header>

      <nav className="tabs">
        <div className="container">
          <button
            className={`tab ${tabActiva === 'chatbot' ? 'active' : ''}`}
            onClick={() => setTabActiva('chatbot')}
          >
            <MessageSquare size={20} />
            <span>Chatbot</span>
          </button>
          <button
            className={`tab ${tabActiva === 'dashboard' ? 'active' : ''}`}
            onClick={() => setTabActiva('dashboard')}
          >
            <BarChart3 size={20} />
            <span>Dashboard</span>
          </button>
          <button
            className={`tab ${tabActiva === 'graficos' ? 'active' : ''}`}
            onClick={() => setTabActiva('graficos')}
          >
            <PieChart size={20} />
            <span>Gráficos</span>
          </button>
          <button
            className={`tab ${tabActiva === 'rpa' ? 'active' : ''}`}
            onClick={() => setTabActiva('rpa')}
          >
            <Bot size={20} />
            <span>RPA</span>
          </button>
        </div>
      </nav>

      <main className="main">
        <div className="container">
          {tabActiva === 'chatbot' && <ChatBot />}
          {tabActiva === 'dashboard' && <Dashboard />}
          {tabActiva === 'graficos' && <GraficosInteractivos />}
          {tabActiva === 'rpa' && <RPAMonitor />}
        </div>
      </main>
    </div>
  )
}

export default App
