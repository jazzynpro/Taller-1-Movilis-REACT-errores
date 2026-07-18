import { useState, useEffect } from 'react';

export default function Caso1Corregido() {
  const [contador, setContador] = useState(0);

  useEffect(() => {
    setContador(1); 
  }, []);

  return (
    <div style={{ border: '2px solid green', padding: '10px', margin: '10px' }}>
      <h3>Caso 1: Versión Corregida</h3>
      <p>Valor fijo tras montaje: {contador}</p>
    </div>
  );
}