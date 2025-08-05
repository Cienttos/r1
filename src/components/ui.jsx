import React from 'react';

// Botón principal con colores de fondo azul, tamaño variable y efecto hover
export function BotonPrimario({ onClick, children, size = 'md' }) {
  const base =
    'bg-blue-600 hover:bg-blue-800 text-white font-semibold shadow transition-colors duration-200 focus:outline-none';

  // Definición de tamaños para padding, texto y bordes
  const sizes = {
    sm: 'py-1 px-3 text-sm rounded-md',
    md: 'py-2 px-4 text-base rounded-lg',
    lg: 'py-3 px-6 text-lg rounded-xl',
  };

  // Combina clases base con la clase del tamaño seleccionado
  return (
    <button onClick={onClick} className={`${base} ${sizes[size]}`}>
      {children}
    </button>
  );
}

// Botón secundario con borde azul y efecto hover que invierte colores
export function BotonSecundario({ onClick, children, size = 'md' }) {
  const base =
    'border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-semibold shadow transition-colors duration-200 focus:outline-none';

  const sizes = {
    sm: 'py-1 px-3 text-sm rounded-md',
    md: 'py-2 px-4 text-base rounded-lg',
    lg: 'py-3 px-6 text-lg rounded-xl',
  };

  return (
    <button onClick={onClick} className={`${base} ${sizes[size]}`}>
      {children}
    </button>
  );
}

// Card para mostrar un perfil con imagen, nombre, apellido y profesión
export function Card({ name, lastname, img, profession }) {
  return (
    <div className="max-w-sm mx-auto bg-white rounded-2xl shadow-md overflow-hidden border border-gray-200">
      <div className="flex items-center p-6 space-x-4">
        {/* Imagen redonda con borde */}
        <img
          className="w-20 h-20 rounded-full object-cover border border-gray-300"
          src={img}
          alt={`${name} ${lastname}`}
        />
        <div>
          {/* Nombre y apellido */}
          <h2 className="text-xl font-semibold text-gray-800">
            {name} {lastname}
          </h2>
          {/* Profesión en texto más pequeño y gris */}
          <p className="text-gray-500 text-sm">{profession}</p>
        </div>
      </div>
    </div>
  );
}

// Input de texto estilizado con borde y foco azul
export function InputTexto({ value, onChange, placeholder }) {
  return (
    <input
      type="text"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="flex-grow px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  );
}

// Item para lista de tareas o elementos clickeables con estilo según si está completado
export function ItemLista({ completada, children, onClick }) {
  // Cambia estilos si está completada (tachado y gris) o no (fondo blanco con hover)
  const estilos = completada
    ? 'line-through text-gray-400 bg-gray-100'
    : 'bg-gray-50 hover:bg-gray-100';

  return (
    <li
      onClick={onClick}
      className={`cursor-pointer px-4 py-2 rounded-md select-none ${estilos}`}
    >
      {children}
    </li>
  );
}

// Componente para mostrar mensajes informativos o de éxito con estilos diferenciados
export function Mensaje({ children, tipo = "info" }) {
  // Diferentes estilos para tipos de mensajes
  const estilos = {
    info: "text-blue-700 bg-blue-100 border border-blue-300",
    success: "text-green-700 bg-green-100 border border-green-300",
  };

  return (
    <div className={`p-4 rounded-md ${estilos[tipo]}`}>
      <p className="text-lg font-medium text-center">{children}</p>
    </div>
  );
}
