import { useState } from 'react'
import Inicio from './components/Inicio'
import Lista from './components/Lista'
import './App.css'

function App() {
  const [pantalla, setPantalla] = useState('inicio')

  if (pantalla === 'inicio') {
    return <Inicio onCargar={() => setPantalla('lista')} />
  }

  return <Lista onVolver={() => setPantalla('inicio')} />
}

export default App