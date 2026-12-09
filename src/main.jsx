import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/plus-jakarta-sans'
import '@fontsource/andika/400.css'
import '@fontsource/andika/700.css'
import './styles/base.css'
import './styles/ui.css'
import './styles/screens.css'
import './styles/screens2.css'
import './styles/screens3.css'
import './styles/simple.css'
import './styles/fx.css'
import './styles/practice.css'
import { StoreProvider } from './lib/store.jsx'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <StoreProvider>
      <App />
    </StoreProvider>
  </StrictMode>,
)
