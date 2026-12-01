import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import ErroApp from './components/ErroApp.jsx'
import './index.css'

// Guarda o evento de instalação (Android/Chrome) para o botão "Instalar app".
window.__instalar = null
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); window.__instalar = e; window.dispatchEvent(new Event('instalar-pronto')) })
if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}))

createRoot(document.getElementById('root')).render(<ErroApp><App /></ErroApp>)
