import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/plus-jakarta-sans/400.css'
import '@fontsource/plus-jakarta-sans/500.css'
import '@fontsource/plus-jakarta-sans/600.css'
import '@fontsource/plus-jakarta-sans/700.css'
import '@fontsource/plus-jakarta-sans/800.css'
import '@fontsource/dancing-script/600.css'
import '@fontsource/dancing-script/700.css'
import './index.css'
import App from './App.jsx'
import Admin from './admin/Admin.jsx'
import { apply, services, setCultos } from './data/site'
import { loadWindow } from './lib/schedule'
import { supabase } from './lib/supabase'

if (supabase) {
  try {
    const { data } = await supabase.from('content').select('data').maybeSingle().abortSignal(AbortSignal.timeout(5000))
    if (data) apply(data.data)
  } catch {
    /* sem conexão: usa os dados padrão */
  }
}
setCultos(await loadWindow(services))
const isAdmin = new URLSearchParams(location.search).has('admin')

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {isAdmin ? <Admin /> : <App />}
  </StrictMode>,
)
