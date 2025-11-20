# 🏛️ Sistema de Trámites Municipales con IA

Sistema completo de gestión de trámites municipales con **IA Conversacional**, **Gráficos Interactivos** y **RPA (Automatización Robótica de Procesos)**.

## ✨ Características

✅ **IA Conversacional**: Chatbot inteligente que guía a los usuarios en el registro de trámites
✅ **Interfaz Amigable**: Diseño moderno y responsivo con React
✅ **Gráficos Interactivos**: Visualización de datos en tiempo real con Recharts
✅ **RPA Automatizado**: Procesamiento automático de trámites sin intervención humana
✅ **Base de Datos**: SQLite para persistencia de datos
✅ **API REST**: Backend con Flask

## 🚀 Instalación y Ejecución

### Prerrequisitos

- Python 3.8+
- Node.js 16+
- npm o yarn

### Paso 1: Clonar el Repositorio

```bash
git clone https://github.com/DiegoCross7/sistema-tramites-municipales-ia.git
cd sistema-tramites-municipales-ia
```

### Paso 2: Configurar el Backend

```bash
cd backend
pip install -r requirements.txt
python app.py
```

El backend estará corriendo en `http://localhost:5000`

### Paso 3: Configurar el Frontend

```bash
cd frontend
npm install
npm run dev
```

El frontend estará corriendo en `http://localhost:3000`

### Paso 4: Abrir en el Navegador

Abre tu navegador en `http://localhost:3000`

## 📁 Estructura del Proyecto

```
sistema-tramites-municipales-ia/
├── backend/              # API Python con Flask
│   ├── app.py           # Servidor principal
│   ├── chatbot.py       # Lógica del chatbot IA
│   ├── rpa_service.py   # Servicio RPA
│   ├── database.py      # Gestión de base de datos
│   └── requirements.txt # Dependencias Python
├── frontend/            # Aplicación React
│   ├── src/
│   │   ├── components/  # Componentes React
│   │   ├── App.jsx      # Componente principal
│   │   └── App.css      # Estilos
│   └── package.json     # Dependencias Node
└── data/                # Base de datos SQLite
```

## 🎯 Funcionalidades Implementadas

### 1. IA Conversacional
- Chatbot inteligente que entiende consultas en lenguaje natural
- Guía paso a paso para registro de trámites
- Validación de datos (email, teléfono)
- Historial de conversaciones

### 2. Interfaz Amigable
- Diseño moderno con gradientes y sombras
- Responsivo (funciona en móviles y tablets)
- Navegación por pestañas
- Actualización en tiempo real

### 3. Gráficos Interactivos
- **Trámites por Tipo**: Gráfico de barras
- **Estado de Trámites**: Gráfico circular
- **Tendencia Temporal**: Gráfico de líneas
- Actualización automática cada 15 segundos

### 4. Servicio RPA
- Procesamiento automático de trámites
- Validación de documentación
- Verificación de datos
- Generación de formularios oficiales
- Logs detallados de cada proceso
- Modo manual y automático

## 🎨 Tipos de Trámites Soportados

1. Licencia de Construcción
2. Cédula de Identidad
3. Acta de Nacimiento
4. Permiso de Comercio
5. Pago de Impuestos
6. Servicio de Agua
7. Servicio de Luz
8. Recolección de Basura

## 📊 Estadísticas en Tiempo Real

- Total de trámites registrados
- Total de conversaciones
- Procesos RPA ejecutados
- Distribución por tipo
- Estados de trámites
- Tendencias por día

## 🔒 Base de Datos

SQLite con 3 tablas principales:
- `tramites`: Registro de todos los trámites
- `conversaciones`: Historial del chatbot
- `rpa_logs`: Logs de procesos automatizados

## 🎓 Ideal para Proyectos Académicos

Este proyecto cumple con todos los requisitos:

✅ Caso práctico real (trámites municipales)
✅ IA conversacional funcional
✅ Interfaz amigable y profesional
✅ Gráficos interactivos con datos reales
✅ RPA que automatiza procesos manuales
✅ Código limpio y bien estructurado
✅ Sin comentarios innecesarios
✅ Completamente funcional

## 🌟 Tecnologías Utilizadas

**Backend:**
- Python 3.8+
- Flask (API REST)
- SQLite (Base de datos)
- Flask-CORS

**Frontend:**
- React 18
- Vite (Build tool)
- Recharts (Gráficos)
- Lucide React (Iconos)
- Axios (HTTP client)

## 📝 Licencia

MIT License - Libre para uso académico y comercial

## 👨‍💻 Autor

DiegoCross7

¡Listo para impresionar! 🚀
