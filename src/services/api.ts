import axios from 'axios';

// Crear instancia de Axios con configuración base
const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 10000, // 10 segundos de timeout
  headers: {
    'Content-Type': 'application/json',
  }
});

// Interceptor para requests (para agregar token de autenticación en el futuro)
api.interceptors.request.use(
  (config) => {
    // Aquí puedes agregar tokens de autenticación si es necesario
    // const token = localStorage.getItem('token');
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para responses (manejo global de errores)
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Manejo global de errores
    if (error.response?.status === 401) {
      // Manejar errores de autenticación
      // localStorage.removeItem('token');
      // window.location.href = '/login';
    }
    
    // Extraer mensaje de error de la respuesta
    const errorMessage = error.response?.data?.message || 
                        error.response?.data?.detail ||
                        error.message ||
                        'Error de conexión';
    
    return Promise.reject({
      ...error,
      message: errorMessage
    });
  }
);

export default api;
