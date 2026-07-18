import { useState } from 'react'
import Caso1Corregido from './components/Caso1useEffect/Caso1Corregido'
//import Caso1Error from './components/Caso1useEffect/Caso1Error' 
import Caso2Corregido from './components/Caso2ReRenders/Caso2Corregido'
// import Caso2Error from './components/Caso2ReRenders/Caso2Error' 

import './App.css'

function App() {
  return (
    <div style={{ fontFamily: 'sans-serif', padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Bucles Infinitos en React</h1>
      <p>Cynthia Cacuango</p>
      
      <hr />
      <h2>Caso 1 useEffect Infinito</h2>
      <Caso1Corregido />
      {/* <Caso1Error /> */}

      <hr />
      <h2>Caso 2 Too Many Re-renders</h2>
       <Caso2Corregido /> 
      {/* <Caso2Error /> */}
    </div>
  )
}

export default App