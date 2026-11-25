import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { CHAVE_PROGRESSO } from './lessons.js'

const navegacao = performance.getEntriesByType('navigation')[0]
if (navegacao?.type === 'reload') {
  try {
    localStorage.removeItem(CHAVE_PROGRESSO)
    localStorage.removeItem('ingles-do-dia-a-dia:vinheta-ativada')
  } catch (erro) {
    console.error('Não foi possível apagar os dados salvos.', erro)
  }
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
