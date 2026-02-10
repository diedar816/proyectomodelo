personaService.ts

// src/services/personaService.ts
import axios from "axios";
import type { Persona } from "../types";

const API_URL = "http://localhost:3000/persona";

export const getAllItems = async (): Promise<Persona[]> => {
  try {
    const response = await axios.get(`${API_URL}/getall`);
    return response.data;
  } catch (error) {
    console.error("Error al obtener los funcionarios:", error);
    throw error;
  }
};

export const getPersonaById = async (id: number): Promise<Persona> => {
  try {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error al obtener la persona con ID ${id}:`, error);
    throw new Error(`Error al obtener la persona con ID ${id}`);
  }
};

export const createPersona = async (persona: Omit<Persona, 'id'>) => {
  try {
    const response = await axios.post(API_URL, persona);
    return response.data;
  } catch (error) {
    console.error("Error al crear persona:", error);
    throw error;
  }
};

export const updatePersona = async (id: number, persona: Persona) => {
  try {
    const response = await axios.patch(`${API_URL}/${id}`, persona);
    return response.data;
  } catch (error) {
    console.error("Error al actualizar persona:", error);
    throw error;
  }
};

export const deletePersona = async (id: number) => {
  try {
    await axios.delete(`${API_URL}/${id}`);
    return true;
  } catch (error) {
    console.error("Error al eliminar persona:", error);
    return false;
  }
};