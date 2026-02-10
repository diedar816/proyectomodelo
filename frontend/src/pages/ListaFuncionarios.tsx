import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getAllItems, deletePersona, getFuncionariosCount } from "../services/personaService";
import type { Persona } from "../types";

const ListaFuncionarios = () => {
  const navigate = useNavigate();
  const [personas, setPersonas] = useState<Persona[]>([]);
  const [totalFuncionarios, setTotalFuncionarios] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const cargarFuncionarios = async () => {
      try {
        setLoading(true);
        const [data, total] = await Promise.all([
          getAllItems(),
          getFuncionariosCount(),
        ]);
        setPersonas(data);
        setTotalFuncionarios(total);
        setError(null);
      } catch (err) {
        console.error(err);
        setError("Error al cargar los funcionarios. Por favor, intente más tarde.");
      } finally {
        setLoading(false);
      }
    };

    cargarFuncionarios();
  }, []);

  const handleDelete = async (id: number) => {
    const confirmacion = window.confirm("¿Estás seguro de que deseas eliminar este funcionario?");
    if (!confirmacion) return;

    try {
      await deletePersona(id);
      setPersonas((prev) => prev.filter((p) => p.id !== id));

      const total = await getFuncionariosCount(); // Actualizar el total desde backend
      setTotalFuncionarios(total);
    } catch (error) {
      alert("❌ Error al eliminar el funcionario. Intenta nuevamente.");
      console.error(error);
    }
  };

  return (
    <div className="min-vh-100 d-flex flex-column">
      <header className="bg-white shadow-sm">
        <div className="container py-3">
          <div className="row align-items-center">
            <div className="col-auto">
              <img
                src="/src/assets/Fiscalia General de la Nación.jpeg"
                alt="Logo Fiscalía General de la Nación"
                style={{ height: "60px" }}
                className="img-fluid"
              />
            </div>
            <div className="col">
              <h1 className="h3 mb-0 text-primary">FUNCIONARIOS REGISTRADOS</h1>
              <div className="d-flex justify-content-between align-items-center mb-4">
                {totalFuncionarios !== null && (
                  <div className="d-inline-flex flex-column align-items-center px-3 py-2 bg-white text-dark fw-bold border rounded">
                    <span className="fs-4">{totalFuncionarios}</span>
                    <span className="fs-6 text-uppercase">Total funcionarios</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      <nav className="bg-primary">
        <div className="container">
          <div className="d-flex py-2">
            <button
              onClick={() => navigate("/")}
              className="btn btn-link text-white text-decoration-none me-3"
            >
              Inicio
            </button>
            <button
              onClick={() => navigate("/gestion-personas")}
              className="btn btn-link text-white text-decoration-none"
            >
              Registro
            </button>
          </div>
        </div>
      </nav>

      <main className="flex-grow-1 py-4" style={{ background: "linear-gradient(to bottom, #E3F2FD, #BBDEFB)" }}>
        <div className="container">
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Cargando...</span>
              </div>
            </div>
          ) : error ? (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          ) : (
            <div className="card shadow">
              <div className="card-body">
                <h5 className="card-title mb-4">Lista de Funcionarios Registrados</h5>
                {personas.length > 0 ? (
                  <div className="table-responsive">
                    <table className="table table-hover">
                      <thead className="table-light">
                        <tr>
                          <th>ID</th>
                          <th>Nombre</th>
                          <th>Cargo</th>
                          <th>Teléfono</th>
                          <th>Correo</th>
                          <th>Ubicación</th>
                          <th>Acciones</th>
                        </tr>
                      </thead>
                      <tbody>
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
                                onClick={() => navigate(`/editar-persona/${persona.id}`)}
                              >
                                Editar
                              </button>
                              <button
                                className="btn btn-sm btn-outline-danger"
                                onClick={() => handleDelete(persona.id)}
                              >
                                Eliminar
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="text-center py-4">
                    <p className="text-muted mb-0">No hay funcionarios registrados</p>
                    <button
                      onClick={() => navigate("/gestion-personas")}
                      className="btn btn-primary mt-3"
                    >
                      Registrar Nuevo Funcionario
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </main>

      <footer className="bg-dark text-light py-3">
        <div className="container text-center">
          <p className="mb-0">© 2025 Fiscalía General de la Nación. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
};

export default ListaFuncionarios;
