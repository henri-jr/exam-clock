import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { ClockModel } from './model/ClockModel.js'
import { ClockController } from './controller/ClockController.js'
import ClockView from './view/ClockView.jsx'
import './styles.css'

// Wire up M, V and C once, outside React's render cycle.
const model = new ClockModel()
const controller = new ClockController(model)

function App() {
  useEffect(() => {
    controller.start()
    return () => controller.stop()
  }, [])
  return <ClockView model={model} controller={controller} />
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
