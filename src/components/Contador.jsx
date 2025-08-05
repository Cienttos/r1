import { useState } from 'react';
import { BotonPrimario, Mensaje } from './ui.jsx'; 

export default function Contador() {
  // Estado local para almacenar el valor del contador, inicia en 0
  const [valor, setValor] = useState(0);

  return (
    <div className="flex flex-col items-center gap-4 p-6 bg-white rounded-xl shadow-md max-w-xs mx-auto">
      {/* Título del componente */}
      <h2 className="text-2xl font-semibold text-gray-800">Contador</h2>

      {/* Muestra el valor actual dentro de un mensaje estilizado */}
      <Mensaje tipo="success">{valor}</Mensaje>

      {/* Botones para disminuir y aumentar el valor */}
      <div className="flex gap-4">
        {/* Botón para restar 1 al valor */}
        <BotonPrimario size="sm" onClick={() => setValor(valor - 1)}>-</BotonPrimario>

        {/* Botón para sumar 1 al valor */}
        <BotonPrimario size="sm" onClick={() => setValor(valor + 1)}>+</BotonPrimario>
      </div>
    </div>
  );
}
