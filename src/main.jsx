import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './styles.css'

// createRoot es la API moderna de React 18 para montar la app
// (reemplaza a ReactDOM.render, que quedó deprecado).
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
