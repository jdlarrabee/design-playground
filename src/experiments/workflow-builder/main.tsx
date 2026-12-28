import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@/index.css'
import '@xyflow/react/dist/style.css'
import './theme.css'
import { WorkflowBuilder } from './WorkflowBuilder'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <WorkflowBuilder />
  </StrictMode>,
)
