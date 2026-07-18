Taller de bucles infinitos
Nombre: Cynthia Cacuango
Paralelo: A
Asigantura: Front

Caso 1 Bucle Infinito mediante useEffect

• Qué ocurre cuando se ejecuta el ejemplo con error.
El contador se efectua infinitas veces y no para.
• Por qué se produce el bucle infinito o el error de renderizado.
Porque se ejecuta un set State dentro del useEffect sin dependencia por lo que al renderizarse se vuelve a ejecutar el use Effect
• Qué síntomas aparecen en la aplicación, el navegador o la consola.
Caso1Error.jsx:10
 Maximum update depth exceeded
• Cómo se solucionó el problema y por qué la corrección evita nuevas renderizaciones innecesarias.
Se añadio [] este arreglo de dependencias
• Cuál es la diferencia entre la versión con error y la versión corregida.
Que la version con error se ejecuta infinitamente y la corregida solo 1 vez
• Cómo instalar y ejecutar el proyecto localmente.
PASOS
Comando npm create vite@latest 

Project name: tareas 

Package name:  

Select a framework: React 

Select a variant: JavaScript 

Which linter to use? : Oxlint, ESLint (aquí chat gpt me dijo elegir ESLint 

Install witch npm and start now: YES 


Caso 2 Error Too many re-renders
Qué ocurre cuando se ejecuta el ejemplo con error.
React detiene la ejecución inmediatamente y lanza un error crítico en la pantalla
• Por qué se produce el bucle infinito o el error de renderizado.
Se mandó a llamar a setState de forma directa en el cuerpo principal de la función del componente
• Qué síntomas aparecen en la aplicación, el navegador o la consola.
La pantalla se queda en blanco
• Cómo se solucionó el problema y por qué la corrección evita nuevas renderizaciones innecesarias.
Se movió la lógica de actualización dentro de una función manejadora de eventos vinculada a un botón
• Cuál es la diferencia entre la versión con error y la versión corregida.
Ahora solo cambia el estado mediante el button 


