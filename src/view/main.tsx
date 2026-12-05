import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@takesix/react/style.css'
import '../base.css'
import './view.css'
import { View } from './View'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <View />
  </StrictMode>,
)
