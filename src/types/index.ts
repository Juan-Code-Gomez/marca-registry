// Tipos para el sistema de registro de marcas

export interface RegistroMarca {
  id: number;
  marca: string;
  titular: string;
  estado: EstadoMarca;
  fecha_creacion: string;
  fecha_actualizacion: string;
}

export type EstadoMarca = 'en_tramite' | 'aprobado' | 'rechazado' | 'pendiente';

export interface CreateRegistroMarca {
  marca: string;
  titular: string;
  estado?: EstadoMarca;
}

export interface UpdateRegistroMarca {
  marca?: string;
  titular?: string;
  estado?: EstadoMarca;
}

// Tipos para la respuesta de la API
export interface ApiResponse<T> {
  message: string;
  data: T;
}

export interface ApiErrorResponse {
  message: string;
  errors?: Record<string, string[]>;
}

// Tipos para paginación (si se implementa)
export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

// Tipos para el flujo paso a paso
export interface CrearPasoUno {
  marca: string;
}

export interface CrearPasoDos {
  registro_id: number;
  titular: string;
}

export interface ResumenRegistro {
  marca: string;
  titular: string;
}

// Estados de loading para el UI
export interface LoadingState {
  loading: boolean;
  error: string | null;
}
