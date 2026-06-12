import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'antd/dist/reset.css'
import './index.css'
import './styles/styles.scss'
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from './services/store.tsx'
import './config/i18n.ts'

createRoot(document.getElementById('root')!).render(
  <Provider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </Provider>

)
