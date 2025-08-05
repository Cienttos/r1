import { useState } from "react";
import { BotonPrimario, InputTexto, ItemLista } from "../components/ui.jsx";

export default function ListaDeTareas() {
  // Estado que guarda todas las tareas, inicialmente vacío
  const [tareas, setTareas] = useState([]);

  // Estado que guarda el texto de la tarea nueva que escribe el usuario
  const [nuevaTarea, setNuevaTarea] = useState("");

  // Función para agregar una tarea nueva
  function agregarTarea() {
    // Quitamos espacios al principio y final del texto para validar
    const tareaSinEspacios = nuevaTarea.trim();

    // Si el texto está vacío (solo espacios), no hacemos nada
    if (tareaSinEspacios === "") {
      return;
    }

    // Creamos un objeto que representa la nueva tarea
    const nueva = {
      texto: tareaSinEspacios,
      completada: false, // por defecto, la tarea no está completada
    };

    // Creamos un nuevo array copiando las tareas actuales y agregando la nueva al final
    const nuevasTareas = [...tareas, nueva];

    // Actualizamos el estado con la lista nueva de tareas
    setTareas(nuevasTareas);

    // Limpiamos el input para que quede vacío después de agregar
    setNuevaTarea("");
  }

  // Función para cambiar el estado completado/no completado de una tarea
  function toggleTarea(index) {
    // Creamos una copia del array de tareas para no mutar el estado directamente
    const tareasCopia = [...tareas];

    // Obtenemos la tarea que corresponde al índice recibido
    const tarea = tareasCopia[index];

    // Cambiamos el estado completada a su opuesto (true -> false, false -> true)
    tarea.completada = !tarea.completada;

    // Actualizamos el estado con la copia modificada
    setTareas(tareasCopia);
  }

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-xl shadow-md space-y-4">
      <h2 className="text-2xl font-bold text-gray-800 text-center">
        Lista de Tareas
      </h2>

      <div className="flex gap-2">
        <InputTexto
          value={nuevaTarea}
          onChange={(e) => setNuevaTarea(e.target.value)}
          placeholder="Escribe una tarea..."
        />
        <BotonPrimario onClick={agregarTarea} size="md">
          Agregar
        </BotonPrimario>
      </div>

      <ul className="space-y-2">
        {tareas.map((tarea, index) => (
          <ItemLista
            key={index}
            completada={tarea.completada}
            onClick={() => toggleTarea(index)}
          >
            {tarea.texto}
          </ItemLista>
        ))}
      </ul>
    </div>
  );
}
