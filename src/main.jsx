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
import './styles/folio.css'
import './styles/notebook.css'
import './styles/origin.css' // the first commit's colours and fonts; keep it last
import { StoreProvider } from './lib/store.jsx'
import App from './App.jsx'
import { LITE } from './lib/device.js'

if (LITE) document.documentElement.classList.add('lite')

const root = createRoot(document.getElementById('root'))
if (import.meta.env.DEV && location.search.includes('kancil-lab')) {
  import('./dev/KancilLab.jsx').then(({ default: Lab }) => root.render(<Lab />))
} else {
  root.render(
    <StrictMode>
      <StoreProvider>
        <App />
      </StoreProvider>
    </StrictMode>,
  )
}
