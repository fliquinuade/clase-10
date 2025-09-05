import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ThemeProvider } from './contexts/ThemeContext.jsx'

//3. El ThemeProvider envuelve a la App para proporcionar el contexto theme y toggleTheme
createRoot(document.getElementById('root')).render(
  // <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  // </StrictMode>,
)
