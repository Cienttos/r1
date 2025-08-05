import React, { useState } from 'react';
import { BotonPrimario, Mensaje } from './ui.jsx';
import P1 from '../pages/P1.jsx';
import P2 from '../pages/P2.jsx';
import P3 from '../pages/P3.jsx';
import P4 from '../pages/P4.jsx';
import P5 from '../pages/P5.jsx';

export default function Ejercicios() {
  // Estado local para saber qué página (punto) mostrar
  const [page, setPage] = useState('');

  return (
    <div className="min-h-screen flex flex-col items-center justify-start p-6 gap-6 bg-gray-50">
      {/* Título principal centrado */}
      <h1 className="text-3xl font-bold text-gray-800 text-center">
        Ejercicios
      </h1>

      {/* Botones para seleccionar el punto a mostrar */}
      <div className="flex flex-wrap justify-center gap-4">
        <BotonPrimario size="lg" onClick={() => setPage('p1')}>Punto 1</BotonPrimario>
        <BotonPrimario size="lg" onClick={() => setPage('p2')}>Punto 2</BotonPrimario>
        <BotonPrimario size="lg" onClick={() => setPage('p3')}>Punto 3</BotonPrimario>
        <BotonPrimario size="lg" onClick={() => setPage('p4')}>Punto 4</BotonPrimario>
        <BotonPrimario size="lg" onClick={() => setPage('p5')}>Punto 5</BotonPrimario>
      </div>

      {/* Contenedor donde se renderiza el contenido seleccionado */}
      <div className="w-full max-w-2xl mt-6">
        {/* Renderiza el componente según el valor del estado "page" */}
        {page === 'p1' && <P1 />}
        {page === 'p2' && <P2 />}
        {page === 'p3' && <P3 />}
        {page === 'p4' && <P4 />}
        {page === 'p5' && <P5 />}
        
        {/* Mensaje que se muestra cuando no hay ninguna página seleccionada */}
        {!page && (
          <Mensaje tipo="info">
            Selecciona un punto para ver su contenido
          </Mensaje>
        )}
      </div>
    </div>
  );
}
