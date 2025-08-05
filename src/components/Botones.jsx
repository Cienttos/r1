import React from 'react';

export function BotonOpciones({ onClick, children }) {
  const bg = `bg-blue-500 hover:bg-blue-700 text-white py-2 px-4 rounded`;

  return (
    <button onClick={onClick} className={bg}>
      {children}
    </button>
  );
}
