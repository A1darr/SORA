import { createRoot } from 'react-dom/client'
import { BrowserRouter, HashRouter } from 'react-router-dom'
import '@fontsource-variable/manrope'
import './style.css'
import App from './App'
// GitHub Pages обслуживает только статические файлы. Маршрут после # обрабатывает React.
const Router = import.meta.env.BASE_URL === '/' ? BrowserRouter : HashRouter

createRoot(document.getElementById('root')).render(
  <Router>
    <App />
  </Router>,
)
