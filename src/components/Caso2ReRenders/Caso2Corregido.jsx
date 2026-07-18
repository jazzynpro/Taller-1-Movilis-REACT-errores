import { useState } from 'react';

export default function Caso2Corregido() {
  const [cuenta, setCuenta] = useState(0);

  
  const manejarClick = () => {
    setCuenta(cuenta + 1);
  };

  return (
    <div style={{ border: '2px solid green', padding: '10px', margin: '10px' }}>
      <h3>Caso 2: Versión Corregida</h3>
      <p>Cuenta: {cuenta}</p>
      <button onClick={manejarClick}>Contador</button>
    </div>
  );
}