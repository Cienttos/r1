import { useState } from "react";
import { BotonPrimario, InputTexto, Mensaje } from "../components/ui.jsx";

export default function FormularioBienvenida() {
  // Estado para guardar el valor actual del input (nombre)
  const [nombre, setNombre] = useState("");
  
  // Estado para saber si el formulario fue enviado para mostrar el mensaje
  const [enviado, setEnviado] = useState(false);

  // Función que se ejecuta al enviar el formulario
  function manejarEnvio(evento) {
    // Prevenir que el formulario recargue la página por defecto
    evento.preventDefault();

    // Limpiar espacios al inicio y fin del nombre
    const nombreLimpio = nombre.trim();

    // Si el nombre está vacío, no hacer nada
    if (nombreLimpio === "") return;

    // Guardar el nombre limpio en el estado (opcional, acá el nombre ya está en estado)
    setNombre(nombreLimpio);

    // Cambiar el estado para indicar que el formulario fue enviado
    setEnviado(true);
  }

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-xl shadow-md space-y-4 text-center">
      <h2 className="text-2xl font-bold text-gray-800">
        Formulario de Bienvenida
      </h2>

      <form onSubmit={manejarEnvio} className="flex gap-2 justify-center">
        <InputTexto
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          placeholder="Escribe tu nombre"
        />
        <BotonPrimario type="submit" size="md">
          Enviar
        </BotonPrimario>
      </form>

      {enviado && (
    <Mensaje tipo="success">{nombre} </Mensaje>
      )}
    </div>
  );
}
