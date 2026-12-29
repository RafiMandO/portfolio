import { createRoot } from 'react-dom/client'
import '@fontsource-variable/archivo/wdth.css'
import './styles.css'
import App from './App.jsx'
import { startSmooth } from './smooth.js'

startSmooth()
createRoot(document.getElementById('root')).render(<App />)
