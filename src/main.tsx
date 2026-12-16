import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import '@fontsource/tiro-tamil/latin-400.css'
import '@fontsource-variable/anek-latin/wght.css'
import './styles/base.css'
import './styles/sections.css'
import './styles/choice.css'
import './styles/service-popup.css'
import './styles/service-page.css'
import './styles/about.css'
import './styles/residents.css'
import App from './App.tsx'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Built pages already contain their HTML (see scripts/prerender.mjs); in development the root is empty
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
