// Importamos React y el tipo Persona que definimos previamente
import React from "react";
import type { Persona } from "../types";



// Definimos las propiedades (props) que recibirá el componente PersonaList
interface PersonaListProps {
  personas: Persona[]; // Recibimos un array de personas que será mostrado en la lista
  onEdit: (persona: Persona) => void; // Recibimos una función onEdit que manejará la edición de una persona
}


// Componente funcional PersonaList
const PersonaList: React.FC<PersonaListProps> = ({ personas, onEdit }) => {
  return (
    <div className="card mt-4 shadow">
      <div className="card-body">
        <h5 className="card-title mb-4">Lista de Funcionarios En Esta Sesión</h5>
       
        {/* Verificamos si hay personas para mostrar */}
        {personas.length > 0 ? (
          <div className="table-responsive">
            <table className="table table-hover">
              <thead className="table-light">
                <tr>
                  <th>id</th>
                  <th>Nombre</th>
                  <th>Cargo</th>
                  <th>Teléfono</th>
                  <th>Correo</th>
                  <th>Ubicación</th>
                  <th>Acciones</th> {/* Columna para las acciones (editar, eliminar, etc.) */}
                </tr>
              </thead>
              <tbody>
                {/* Iteramos sobre cada persona en el array de personas */}
                {personas.map((persona) => (
                  <tr key={persona.id}>
                    <td>{persona.id}</td>
                    <td>{persona.nombre}</td>
                    <td>{persona.cargo}</td>
                    <td>{persona.telefono}</td>
                    <td>{persona.correo}</td>
                    <td>{persona.ubicacion}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-outline-primary me-2"
                        onClick={() => {
                          alert("Botón Editar clickeado");
                          // Verificación para ver si persona está correctamente pasada
                          console.log("Botón Editar clickeado para la persona:", persona);
                          onEdit(persona); // Llamamos a la función onEdit con la persona seleccionada
                        }}
                      >
                        Editar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center text-muted py-4">
            <p className="mb-0">No hay funcionarios registrados</p>
          </div>
        )}
      </div>
    </div>
  );
};


export default PersonaList;
