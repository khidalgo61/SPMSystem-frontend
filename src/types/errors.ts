export type ErrorCategory = 'AC' | 'AU' | 'DT' | 'UI' | 'SY' | 'NT';

export type ErrorCode =
  // API Connection
  | 'AC-001' // Sin conexión con el API
  | 'AC-002' // Timeout de API
  | 'AC-003' // API no disponible
  | 'AC-004' // Respuesta inválida del API
  // Authentication
  | 'AU-001' // Token inválido o expirado
  | 'AU-002' // Credenciales incorrectas
  | 'AU-003' // Sin permisos
  // Data
  | 'DT-001' // Error de validación
  | 'DT-002' // Datos duplicados
  | 'DT-003' // Recurso no encontrado
  // User Interface
  | 'UI-001' // Error de renderizado
  | 'UI-002' // Error de navegación
  // System
  | 'SY-001' // Error desconocido del sistema
  | 'SY-002' // Memoria insuficiente
  // Network
  | 'NT-001' // Sin conexión a internet
  | 'NT-002' // Error de CORS
  ;

export interface ErrorLog {
  code: ErrorCode;
  message: string;
  timestamp: string;
  userAgent: string;
  url: string;
  stack?: string;
  componentStack?: string;
  userId?: string;
  sessionId?: string;
  metadata?: Record<string, unknown>;
}

export interface ErrorCodeInfo {
  code: ErrorCode;
  title: string;
  userMessage: string;
  category: ErrorCategory;
}

// Mapeo de códigos de error a mensajes amigables
export const ERROR_CODE_MAP: Record<ErrorCode, ErrorCodeInfo> = {
  // API Connection
  'AC-001': {
    code: 'AC-001',
    title: 'No se puede conectar al servidor',
    userMessage: 'No podemos conectarnos al servidor en este momento. Por favor, verifica tu conexión e intenta nuevamente.',
    category: 'AC',
  },
  'AC-002': {
    code: 'AC-002',
    title: 'El servidor tardó demasiado en responder',
    userMessage: 'El servidor está tardando mucho en responder. Por favor, intenta nuevamente en unos momentos.',
    category: 'AC',
  },
  'AC-003': {
    code: 'AC-003',
    title: 'Servicio no disponible',
    userMessage: 'El servicio no está disponible en este momento. Estamos trabajando para resolverlo.',
    category: 'AC',
  },
  'AC-004': {
    code: 'AC-004',
    title: 'Respuesta del servidor inválida',
    userMessage: 'Recibimos datos inesperados del servidor. Por favor, contacta a soporte técnico.',
    category: 'AC',
  },

  // Authentication
  'AU-001': {
    code: 'AU-001',
    title: 'Sesión expirada',
    userMessage: 'Tu sesión ha expirado. Por favor, inicia sesión nuevamente.',
    category: 'AU',
  },
  'AU-002': {
    code: 'AU-002',
    title: 'Credenciales incorrectas',
    userMessage: 'El email o la contraseña son incorrectos. Por favor, verifica tus credenciales.',
    category: 'AU',
  },
  'AU-003': {
    code: 'AU-003',
    title: 'Sin permisos suficientes',
    userMessage: 'No tienes permisos para realizar esta acción. Contacta a tu administrador.',
    category: 'AU',
  },

  // Data
  'DT-001': {
    code: 'DT-001',
    title: 'Datos inválidos',
    userMessage: 'Los datos ingresados no son válidos. Por favor, revisa la información e intenta nuevamente.',
    category: 'DT',
  },
  'DT-002': {
    code: 'DT-002',
    title: 'Datos duplicados',
    userMessage: 'Este registro ya existe en el sistema. Por favor, usa datos diferentes.',
    category: 'DT',
  },
  'DT-003': {
    code: 'DT-003',
    title: 'Recurso no encontrado',
    userMessage: 'El recurso que buscas no existe o fue eliminado.',
    category: 'DT',
  },

  // User Interface
  'UI-001': {
    code: 'UI-001',
    title: 'Error de visualización',
    userMessage: 'Ocurrió un error al mostrar esta página. Por favor, recarga la página.',
    category: 'UI',
  },
  'UI-002': {
    code: 'UI-002',
    title: 'Error de navegación',
    userMessage: 'No pudimos navegar a la página solicitada. Por favor, intenta nuevamente.',
    category: 'UI',
  },

  // System
  'SY-001': {
    code: 'SY-001',
    title: 'Error del sistema',
    userMessage: 'Ocurrió un error inesperado. Nuestro equipo ha sido notificado.',
    category: 'SY',
  },
  'SY-002': {
    code: 'SY-002',
    title: 'Memoria insuficiente',
    userMessage: 'El navegador se quedó sin memoria. Cierra pestañas innecesarias e intenta nuevamente.',
    category: 'SY',
  },

  // Network
  'NT-001': {
    code: 'NT-001',
    title: 'Sin conexión a internet',
    userMessage: 'Parece que no tienes conexión a internet. Verifica tu conexión e intenta nuevamente.',
    category: 'NT',
  },
  'NT-002': {
    code: 'NT-002',
    title: 'Error de seguridad (CORS)',
    userMessage: 'Error de configuración de seguridad. Por favor, contacta a soporte técnico.',
    category: 'NT',
  },
};

// Función helper para obtener info de un código de error
export function getErrorInfo(code: ErrorCode): ErrorCodeInfo {
  return ERROR_CODE_MAP[code];
}

// Función para determinar código de error basado en el error de Axios
export function getErrorCodeFromAxiosError(error: Record<string, unknown> & { response?: { status: number }; request?: unknown; code?: string; message?: string }): ErrorCode {
  if (!error.response && !error.request) {
    return 'SY-001'; // Error desconocido
  }

  if (error.code === 'ECONNABORTED' || error.message?.includes('timeout')) {
    return 'AC-002'; // Timeout
  }

  if (!error.response) {
    // Request made but no response
    if (!navigator.onLine) {
      return 'NT-001'; // Sin internet
    }
    return 'AC-001'; // Sin conexión con API
  }

  const status = error.response.status;

  switch (status) {
    case 401:
      return 'AU-001'; // Token inválido
    case 403:
      return 'AU-003'; // Sin permisos
    case 404:
      return 'DT-003'; // No encontrado
    case 409:
      return 'DT-002'; // Duplicado
    case 422:
      return 'DT-001'; // Validación
    case 503:
      return 'AC-003'; // Servicio no disponible
    default:
      if (status >= 500) {
        return 'AC-003'; // Error del servidor
      }
      return 'SY-001'; // Error desconocido
  }
}
