import { useState } from 'react';

export default function Caso2Error() {
  const [cuenta, setCuenta] = useState(0);

 
  setCuenta(cuenta + 1);

  return (
    <div style={{ border: '2px solid red', padding: '10px', margin: '10px' }}>
      <h3>Caso 2: Versión con Error (Directo en Cuerpo)</h3>
      <p>Cuenta: {cuenta}</p>
    </div>
  );
}