import React from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import { MotionConfig, LazyMotion } from 'motion/react'
import App from './App.jsx'
import './styles/global.css'
import './styles/components.css'
import './styles/pages.css'
import './styles/theme.css'

createRoot(document.getElementById('root')).render(
  <HashRouter>
    <LazyMotion features={() => import('./lib/features.js').then((r) => r.default)}>
      <MotionConfig reducedMotion="user">
        <App />
      </MotionConfig>
    </LazyMotion>
  </HashRouter>
)
