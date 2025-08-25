import api from './api';
import type { 
  RegistroMarca, 
  CreateRegistroMarca, 
  UpdateRegistroMarca,
  ApiResponse,
  CrearPasoUno,
  CrearPasoDos,
  ResumenRegistro,
  PaginatedResponse
} from '@/types';

const ENDPOINTS = {
  REGISTROS: '/registros-marca/',
  CREAR_PASO_A_PASO: '/registros-marca/crear-paso-a-paso/',
  RESUMEN: (id: number) => `/registros-marca/resumen/${id}/`,
};

// Servicios CRUD básicos
export const getRegistrosMarca = async (): Promise<PaginatedResponse<RegistroMarca>> => {
  const response = await api.get(ENDPOINTS.REGISTROS);
  return response.data;
};

export const getRegistroMarca = async (id: number): Promise<RegistroMarca> => {
  const response = await api.get(`${ENDPOINTS.REGISTROS}${id}/`);
  return response.data;
};

export const createRegistroMarca = async (data: CreateRegistroMarca): Promise<ApiResponse<RegistroMarca>> => {
  const response = await api.post(ENDPOINTS.REGISTROS, data);
  return response.data;
};

export const updateRegistroMarca = async (
  id: number, 
  data: UpdateRegistroMarca
): Promise<ApiResponse<RegistroMarca>> => {
  const response = await api.patch(`${ENDPOINTS.REGISTROS}${id}/`, data);
  return response.data;
};

export const deleteRegistroMarca = async (id: number): Promise<ApiResponse<void>> => {
  const response = await api.delete(`${ENDPOINTS.REGISTROS}${id}/`);
  return response.data;
};

// Servicios para el flujo paso a paso
export const crearRegistroPasoUno = async (data: CrearPasoUno): Promise<{ registro_id: number; data: { marca: string } }> => {
  const response = await api.post(ENDPOINTS.CREAR_PASO_A_PASO, {
    ...data,
    paso: 1
  });
  return response.data;
};

export const crearRegistroPasoDos = async (data: CrearPasoDos): Promise<{ data: { marca: string; titular: string } }> => {
  const response = await api.post(ENDPOINTS.CREAR_PASO_A_PASO, {
    ...data,
    paso: 2
  });
  return response.data;
};

export const obtenerResumenRegistro = async (id: number): Promise<ApiResponse<RegistroMarca>> => {
  const response = await api.get(ENDPOINTS.RESUMEN(id));
  return response.data;
};

// Utilidades adicionales
export const getEstadosDisponibles = () => [
  { value: 'en_tramite', label: 'En Trámite' },
  { value: 'aprobado', label: 'Aprobado' },
  { value: 'rechazado', label: 'Rechazado' },
  { value: 'pendiente', label: 'Pendiente' },
];

export const formatearEstado = (estado: string): string => {
  const estados = {
    'en_tramite': 'En Trámite',
    'aprobado': 'Aprobado',
    'rechazado': 'Rechazado',
    'pendiente': 'Pendiente',
  };
  return estados[estado as keyof typeof estados] || estado;
};
