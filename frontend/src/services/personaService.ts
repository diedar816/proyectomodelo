import axios from "axios";
import type { Persona } from "../types";

// ⚠️ Asegúrate que la URL coincida con tu servidor backend (verifica CORS si falla)
const API_URL = "http://localhost:3000/persona";

// Obtener todos los funcionarios
export const getAllItems = async (): Promise<Persona[]> => {
  try {
    const response = await axios.get(`${API_URL}/getall`);
    return response.data;
  } catch (error) {
    console.error("Error al obtener los funcionarios:", error);
    throw error;
  }
};

// Obtener funcionario por ID
export const getPersonaById = async (id: number): Promise<Persona> => {
  try {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error al obtener la persona con ID ${id}:`, error);
    throw new Error(`Error al obtener la persona con ID ${id}`);
  }
};

// Crear nuevo funcionario
export const createPersona = async (persona: Omit<Persona, "id">): Promise<Persona> => {
  try {
    const response = await axios.post(API_URL, persona);
    return response.data;
  } catch (error) {
    console.error("Error al crear persona:", error);
    throw error;
  }
};

// Actualizar funcionario existente
export const updatePersona = async (id: number, persona: Persona): Promise<Persona> => {
  try {
    const response = await axios.patch(`${API_URL}/${id}`, persona);
    return response.data;
  } catch (error) {
    console.error("Error al actualizar persona:", error);
    throw error;
  }
};

// Eliminar funcionario por ID
export const deletePersona = async (id: number): Promise<boolean> => {
  try {
    await axios.delete(`${API_URL}/${id}`);
    return true;
  } catch (error) {
    console.error("Error al eliminar persona:", error);
    return false;
  }
};

// ✅ Obtener cantidad total de funcionarios
export const getFuncionariosCount = async (): Promise<number> => {
  try {
    const response = await axios.get(`${API_URL}/count`);
    if (response.data && typeof response.data.total === "number") {
      return response.data.total;
    } else {
      throw new Error("Formato inesperado en la respuesta del backend.");
    }
  } catch (error) {
    console.error("Error al obtener el conteo de funcionarios:", error);
    throw error;
  }
};
