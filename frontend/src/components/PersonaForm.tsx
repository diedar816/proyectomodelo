import React, { useState } from "react";
import { createPersona } from "../services/personaService";
import type { Persona } from "../types";


interface PersonaFormProps {
  onPersonaCreated: (persona: Persona) => void;
}


interface ValidationErrors {
  nombre?: string;
  telefono?: string;
  correo?: string;
  cargo?: string;
  ubicacion?: string;
  submit?: string;
}


const PersonaForm: React.FC<PersonaFormProps> = ({ onPersonaCreated }) => {
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [correo, setCorreo] = useState("");
  const [cargo, setCargo] = useState("");
  const [ubicacion, setUbicacion] = useState("");
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);


  const validateField = (name: string, value: string): string => {
    switch (name) {
      case 'nombre':
        if (!value.trim()) return 'El nombre es requerido';
        if (value.length < 3) return 'El nombre debe tener al menos 3 caracteres';
        if (value.length > 50) return 'El nombre no puede exceder los 50 caracteres';
        if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]*$/.test(value)) return 'El nombre solo debe contener letras y espacios';
        return '';
      case 'telefono':
        if (!value.trim()) return 'El teléfono es requerido';
        if (!/^\+?\d+$/.test(value)) return 'El teléfono solo puede contener números y el símbolo + al inicio';
        const digitosEnNumero = value.replace(/^\+/, '');
        if (digitosEnNumero.length < 7) return 'El teléfono debe tener al menos 7 dígitos';
        return '';
      case 'correo':
        if (!value.trim()) return 'El correo es requerido';
        if (!/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value))
          return 'Ingrese un correo válido (ejemplo: usuario@dominio.com)';
        if (value.length > 100) return 'El correo no puede exceder los 100 caracteres';
        return '';
      case 'cargo':
        if (!value.trim()) return 'El cargo es requerido';
        if (value.length < 2) return 'El cargo debe tener al menos 2 caracteres';
        if (value.length > 50) return 'El cargo no puede exceder los 50 caracteres';
        if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]*$/.test(value)) return 'El cargo solo debe contener letras y espacios';
        return '';
      case 'ubicacion':
        if (!value.trim()) return 'La ubicación es requerida';
        if (value.length < 2) return 'La ubicación debe tener al menos 2 caracteres';
        if (value.length > 100) return 'La ubicación no puede exceder los 100 caracteres';
        return '';
      default:
        return '';
    }
  };


  const handleInputChange = (name: string, value: string) => {
    const error = validateField(name, value);
    setErrors(prev => ({
      ...prev,
      [name]: error
    }));


    switch (name) {
      case 'nombre':
        setNombre(value);
        break;
      case 'telefono':
        setTelefono(value);
        break;
      case 'correo':
        setCorreo(value);
        break;
      case 'cargo':
        setCargo(value);
        break;
      case 'ubicacion':
        setUbicacion(value);
        break;
    }
  };


  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    console.log("✅ Formulario enviado");


    setIsSubmitting(true);


    const validationErrors: ValidationErrors = {
      nombre: validateField('nombre', nombre),
      telefono: validateField('telefono', telefono),
      correo: validateField('correo', correo),
      cargo: validateField('cargo', cargo),
      ubicacion: validateField('ubicacion', ubicacion)
    };


    console.log("🔎 Validación de campos:", validationErrors);


    const hasErrors = Object.values(validationErrors).some(error => error !== '');
    if (hasErrors) {
      console.warn("⚠️ El formulario contiene errores de validación");
      setErrors(validationErrors);
      setIsSubmitting(false);
      return;
    }


    const nuevaPersona = {
      nombre,
      telefono,
      correo,
      cargo,
      ubicacion,
    };


    console.log("📤 Enviando datos al backend:", nuevaPersona);


    try {
      const personaCreada = await createPersona(nuevaPersona);
      console.log("✅ Persona creada exitosamente:", personaCreada);
      onPersonaCreated(personaCreada);


      // Resetear formulario
      setNombre("");
      setTelefono("");
      setCorreo("");
      setCargo("");
      setUbicacion("");
      setErrors({});
    } catch (error) {
      console.error("❌ Error al crear la persona:", error);
      setErrors({
        ...errors,
        submit: 'Error al crear el funcionario. Por favor, intente nuevamente.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };


  return (
    <div className="card shadow">
      <div className="card-body">
        <h5 className="card-title mb-4">Registrar Nuevo Funcionario</h5>
        {errors.submit && (
          <div className="alert alert-danger" role="alert">
            {errors.submit}
          </div>
        )}
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-md-6">
              <div className="form-floating mb-3">
                <input
                  type="text"
                  className={`form-control ${errors.nombre ? 'is-invalid' : ''}`}
                  id="nombre"
                  placeholder="Nombre"
                  value={nombre}
                  onChange={(e) => handleInputChange('nombre', e.target.value)}
                  required
                />
                <label htmlFor="nombre">Nombre</label>
                {errors.nombre && <div className="invalid-feedback">{errors.nombre}</div>}
              </div>
            </div>


            <div className="col-md-6">
              <div className="form-floating mb-3">
                <input
                  type="tel"
                  className={`form-control ${errors.telefono ? 'is-invalid' : ''}`}
                  id="telefono"
                  placeholder="Teléfono"
                  value={telefono}
                  onChange={(e) => handleInputChange('telefono', e.target.value)}
                  required
                />
                <label htmlFor="telefono">Teléfono</label>
                {errors.telefono && <div className="invalid-feedback">{errors.telefono}</div>}
              </div>
            </div>


            <div className="col-md-12">
              <div className="form-floating mb-3">
                <input
                  type="email"
                  className={`form-control ${errors.correo ? 'is-invalid' : ''}`}
                  id="correo"
                  placeholder="Correo"
                  value={correo}
                  onChange={(e) => handleInputChange('correo', e.target.value)}
                  required
                />
                <label htmlFor="correo">Correo Electrónico</label>
                {errors.correo && <div className="invalid-feedback">{errors.correo}</div>}
              </div>
            </div>


            <div className="col-md-6">
              <div className="form-floating mb-3">
                <input
                  type="text"
                  className={`form-control ${errors.cargo ? 'is-invalid' : ''}`}
                  id="cargo"
                  placeholder="Cargo"
                  value={cargo}
                  onChange={(e) => handleInputChange('cargo', e.target.value)}
                  required
                />
                <label htmlFor="cargo">Cargo</label>
                {errors.cargo && <div className="invalid-feedback">{errors.cargo}</div>}
              </div>
            </div>


            <div className="col-md-6">
              <div className="form-floating mb-3">
                <input
                  type="text"
                  className={`form-control ${errors.ubicacion ? 'is-invalid' : ''}`}
                  id="ubicacion"
                  placeholder="Ubicación"
                  value={ubicacion}
                  onChange={(e) => handleInputChange('ubicacion', e.target.value)}
                  required
                />
                <label htmlFor="ubicacion">Ubicación</label>
                {errors.ubicacion && <div className="invalid-feedback">{errors.ubicacion}</div>}
              </div>
            </div>
          </div>


          <div className="text-center mt-4">
            <button
              type="submit"
              className="btn btn-primary btn-lg px-5"
              disabled={isSubmitting || Object.values(errors).some(e => e !== '')}
            >
              {isSubmitting ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Creando...
                </>
              ) : (
                'CREAR FUNCIONARIO'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};


export default PersonaForm;
