import { useState, useEffect } from 'react';

export default function Caso1Error() {
  const [contador, setContador] = useState(0);

  useEffect(() => {
    setContador(contador + 1);
  }); 

  return (
    <div style={{ border: '2px solid red', padding: '10px', margin: '10px' }}>
      <h3>Caso 1 Versión con Error (useEffect)</h3>
      <p>Contador: {contador} (ERROR)</p>
    </div>
  );
}
