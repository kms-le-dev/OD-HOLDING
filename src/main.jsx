import React from 'react'
import ReactDOM from 'react-dom/client'
import emailjs from '@emailjs/browser'
import App from './App.jsx'
import './index.css'

// Initialisation d'EmailJS
emailjs.init("KhurxGWTIehNK31ms")

const noelModules = import.meta.glob('./noel/Noel.jsx', { eager: true })
const NoelComponent = noelModules['./noel/Noel.jsx']?.default ?? null

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
    {NoelComponent ? <NoelComponent /> : null}
  </React.StrictMode>,
)

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {})
  })
}
