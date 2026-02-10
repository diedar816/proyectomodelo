// src/App.tsx
import React, { useState } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import logo from './assets/Fiscalia General de la Nación.jpeg';


import PersonaList from "./components/PersonaList";
import PersonaForm from "./components/PersonaForm";
import Home from "./pages/Home";
import ListaFuncionarios from "./pages/ListaFuncionarios";
import EditarPersona from "./pages/EditarPersona";

import type { Persona } from "./types";
import './styles/layouts.css';

// Mejor mover fuera de App para no redefinir en cada render
const GestionPersonas: React.FC = () => {
  const [personas, setPersonas] = useState<Persona[]>([]);
  const navigate = useNavigate();

  const handlePersonaCreated = (persona: Persona) => {
    setPersonas([...personas, persona]);
  };

  const handleEdit = (persona: Persona) => {
    if (!persona || !persona.id) {
      console.error("Se ha recibido una persona inválida para editar:", persona);
      return;
    }
    navigate(`/editar-persona/${persona.id}`);
;
  };

  // Si quieres, aquí puedes agregar useEffect para cargar personas iniciales desde API

  return (
    <div className="min-vh-100 d-flex flex-column">
      <header className="bg-white shadow-sm">
        <div className="container py-3">
          <div className="row align-items-center">
            <div className="col-auto">
              {/* Mejor importar imagen para evitar problemas */}
              <img 
                src="/assets/Fiscalia General de la Nación.jpeg" 
                alt="Logo Fiscalía General de la Nación" 
                style={{ height: '60px' }}
                className="img-fluid"
              />
            </div>
            <div className="col">
              <h1 className="h3 mb-0 text-primary">INGRESO DE FUNCIONARIOS</h1>
            </div>
          </div>
        </div>
      </header>

      <nav className="bg-primary">
        <div className="container">
          <div className="d-flex py-2">
            <button onClick={() => navigate('/')} className="btn btn-link text-white text-decoration-none me-3">Inicio</button>
            <button onClick={() => navigate('/lista-funcionarios')} className="btn btn-link text-white text-decoration-none me-3">Ver Funcionarios</button>
            <button className="btn btn-link text-white text-decoration-none active"></button>
          </div>
        </div>
      </nav>

      <main className="flex-grow-1 py-4" style={{ background: 'linear-gradient(to bottom, #E3F2FD, #BBDEFB)' }}>
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-3">
              <div className="card shadow h-100">
                <div className="card-body">
                  <h2 className="h5 card-title text-primary mb-3">Información</h2>
                  <p className="card-text text-muted">
                    Complete el formulario para registrar un nuevo funcionario en el sistema.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-9">
              <PersonaForm onPersonaCreated={handlePersonaCreated} />
              <PersonaList personas={personas} onEdit={handleEdit} />
            </div>
          </div>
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

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/gestion-personas" element={<GestionPersonas />} />
        <Route path="/lista-funcionarios" element={<ListaFuncionarios />} />
        <Route path="/editar-persona/:id" element={<EditarPersona />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
