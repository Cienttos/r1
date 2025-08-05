import React, { useState } from 'react';
import { BotonOpciones } from './Botones.jsx';
import P1 from '../pages/P1.jsx';
import P2 from '../pages/P2.jsx';
import P3 from '../pages/P3.jsx';


export default function Ejercicios() {
  const [page, setPage] = useState('');

  return (
    <div className="p-4">
      <div className="flex space-x-4 mb-4">
        <BotonOpciones color="blue" onClick={() => setPage('p1')}>
          Página 1
        </BotonOpciones>
        <BotonOpciones color="green" onClick={() => setPage('p2')}>
          Página 2
        </BotonOpciones>
        <BotonOpciones color="yellow" onClick={() => setPage('p3')}>
          Página 3
        </BotonOpciones>
      </div>

      <div>
        {page === 'p1' && <P1 />}
        {page === 'p2' && <P2 />}
        {page === 'p3' && <P3 />}
        {!page && <p>Selecciona una página para ver su contenido</p>}
      </div>
    </div>
  );
}