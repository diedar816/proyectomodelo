// src/pages/EditarPersona.tsx
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getPersonaById, updatePersona } from '../services/personaService';
import type { Persona } from '../types';

const EditarPersona: React.FC = () => {
  console.log("⚙️ Componente EditarPersona montado");

  const { id } = useParams();
  const [persona, setPersona] = useState<Persona | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    console.log("🔎 useEffect ejecutado. ID recibido por URL:", id);

    if (id) {
      getPersonaById(Number(id))
        .then((data) => {
          console.log("✅ Datos obtenidos de la persona:", data);
          setPersona(data);
        })
        .catch((error) => {
          console.error("❌ Error al obtener la persona:", error);
          navigate('/lista-funcionarios');
        });
    } else {
      console.warn("⚠️ ID no definido en la URL");
    }
  }, [id, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    console.log("💾 Intentando guardar cambios para ID:", id, "con datos:", persona);

    if (id && persona) {
      try {
        await updatePersona(Number(id), persona);
        alert('Cambios guardados correctamente');
        navigate('/lista-funcionarios');
      } catch (error) {
        console.error('❌ Error al actualizar la persona:', error);
        alert('Hubo un error al guardar los cambios');
      }
    } else {
      console.warn("⚠️ No se puede guardar: ID o persona no válidos", { id, persona });
    }
  };

  if (!persona) {
    console.log("⌛ Persona no cargada aún. Mostrando mensaje de carga...");
    return <div>Cargando...</div>;
  }

  return (
    <div className="container mt-4">
      <h2>Editar Persona</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Nombre</label>
          <input
            type="text"
            className="form-control"
            value={persona.nombre}
            onChange={(e) => setPersona({ ...persona, nombre: e.target.value })}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Teléfono</label>
          <input
            type="text"
            className="form-control"
            value={persona.telefono}
            onChange={(e) => setPersona({ ...persona, telefono: e.target.value })}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Correo Electrónico</label>
          <input
            type="email"
            className="form-control"
            value={persona.correo}
            onChange={(e) => setPersona({ ...persona, correo: e.target.value })}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Cargo</label>
          <input
            type="text"
            className="form-control"
            value={persona.cargo}
            onChange={(e) => setPersona({ ...persona, cargo: e.target.value })}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Ubicación</label>
          <input
            type="text"
            className="form-control"
            value={persona.ubicacion}
            onChange={(e) => setPersona({ ...persona, ubicacion: e.target.value })}
          />
        </div>

        <button type="submit" className="btn btn-primary">Guardar Cambios</button>
      </form>
    </div>
  );
};

export default EditarPersona;
