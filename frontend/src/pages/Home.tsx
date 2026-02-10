import { useNavigate } from 'react-router-dom';


/**
 * Página de inicio
 * Muestra el logo y el botón principal de registro
 */
const Home = () => {
  const navigate = useNavigate();


  return (
    <div className="container-fluid p-0">
      <header className="bg-white shadow-sm py-4">
        <div className="container">
          <div className="row align-items-center justify-content-center">
            <div className="col-auto">
              <img
                src="/src/assets/Fiscalia General de la Nación.jpeg"
                alt="Logo Fiscalía General de la Nación"
                className="img-fluid"
                style={{ height: '60px' }}
              />
            </div>
          </div>
        </div>
      </header>


      <main className="py-5" style={{ minHeight: '80vh', background: 'linear-gradient(to bottom, #E3F2FD, #BBDEFB)' }}>
        <div className="container text-center">
          <div className="row justify-content-center">
            <div className="col-md-8 col-lg-6">
              <div className="card shadow-lg">
                <div className="card-body py-5">
                  <h1 className="card-title mb-4" style={{ color: '#1976D2' }}>
                    Sistema de Registro de Funcionarios
                  </h1>
                  <p className="card-text mb-4 text-muted">
                    Bienvenido al sistema de registro de funcionarios de la Fiscalía General de la Nación
                  </p>
                  <div className="d-grid gap-3 col-lg-8 mx-auto">
                    <button
                      onClick={() => navigate('/gestion-personas')}
                      className="btn btn-primary btn-lg text-uppercase fw-semibold px-4 py-3"
                      style={{
                        letterSpacing: '0.5px',
                        transition: 'all 0.3s ease',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                      }}
                    >
                      REGISTRAR FUNCIONARIOS
                    </button>
                    <button
                      onClick={() => navigate('/lista-funcionarios')}
                      className="btn btn-primary btn-lg text-uppercase fw-semibold px-4 py-3"
                      style={{
                        letterSpacing: '0.5px',
                        transition: 'all 0.3s ease',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                      }}
                    >
                      FUNCIONARIOS REGISTRADOS
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>


      <footer className="bg-dark text-light py-4">
        <div className="container text-center">
          <p className="mb-0">© 2025 Fiscalía General de la Nación. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
};


export default Home;

