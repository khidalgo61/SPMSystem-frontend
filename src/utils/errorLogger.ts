import type { ErrorLog, ErrorCode } from '../types/errors';

const isDevelopment = import.meta.env.DEV;
const ERROR_LOG_KEY = 'spmsystem_error_logs';
const MAX_LOGS_STORED = 50;

/**
 * Genera un ID de sesión único para rastrear errores del mismo usuario
 */
function getSessionId(): string {
  let sessionId = sessionStorage.getItem('session_id');
  if (!sessionId) {
    sessionId = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    sessionStorage.setItem('session_id', sessionId);
  }
  return sessionId;
}

/**
 * Registra un error en el sistema
 */
export function logError(
  code: ErrorCode,
  error: Error,
  metadata?: Record<string, unknown>,
  componentStack?: string
): ErrorLog {
  const errorLog: ErrorLog = {
    code,
    message: error.message,
    timestamp: new Date().toISOString(),
    userAgent: navigator.userAgent,
    url: window.location.href,
    stack: error.stack,
    componentStack,
    sessionId: getSessionId(),
    metadata: {
      ...metadata,
      viewport: {
        width: window.innerWidth,
        height: window.innerHeight,
      },
      online: navigator.onLine,
    },
  };

  // Obtener userId si está autenticado
  try {
    const authData = localStorage.getItem('auth-storage');
    if (authData) {
      const parsed = JSON.parse(authData);
      if (parsed.state?.user?.id) {
        errorLog.userId = String(parsed.state.user.id);
      }
    }
  } catch {
    // Ignorar errores al obtener userId
  }

  // En desarrollo: log detallado en console
  if (isDevelopment) {
    console.group(`🔴 Error ${code}`);
    console.error('Message:', error.message);
    console.error('Stack:', error.stack);
    if (componentStack) {
      console.error('Component Stack:', componentStack);
    }
    console.error('Metadata:', metadata);
    console.groupEnd();
  }

  // Guardar en localStorage
  saveErrorToLocalStorage(errorLog);

  // En producción: enviar a backend (si está configurado)
  if (!isDevelopment) {
    sendErrorToBackend(errorLog);
  }

  return errorLog;
}

/**
 * Guarda el error en localStorage para debugging
 */
function saveErrorToLocalStorage(errorLog: ErrorLog): void {
  try {
    const existingLogs = getErrorLogsFromStorage();
    const newLogs = [errorLog, ...existingLogs].slice(0, MAX_LOGS_STORED);
    localStorage.setItem(ERROR_LOG_KEY, JSON.stringify(newLogs));
  } catch (error) {
    console.error('Failed to save error to localStorage:', error);
  }
}

/**
 * Obtiene los logs de errores almacenados
 */
export function getErrorLogsFromStorage(): ErrorLog[] {
  try {
    const logs = localStorage.getItem(ERROR_LOG_KEY);
    return logs ? JSON.parse(logs) : [];
  } catch {
    return [];
  }
}

/**
 * Limpia los logs de errores almacenados
 */
export function clearErrorLogs(): void {
  localStorage.removeItem(ERROR_LOG_KEY);
}

/**
 * Envía el error al backend (solo en producción)
 */
async function sendErrorToBackend(errorLog: ErrorLog): Promise<void> {
  try {
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
    if (!apiBaseUrl) return;

    // Enviar solo información esencial, sin stack traces completos
    const sanitizedLog = {
      code: errorLog.code,
      message: errorLog.message,
      timestamp: errorLog.timestamp,
      url: errorLog.url,
      userId: errorLog.userId,
      sessionId: errorLog.sessionId,
      metadata: errorLog.metadata,
    };

    await fetch(`${apiBaseUrl}/api/errors`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(sanitizedLog),
    });
  } catch (error) {
    // Silenciosamente fallar - no queremos errores al reportar errores
    if (isDevelopment) {
      console.warn('Failed to send error to backend:', error);
    }
  }
}

/**
 * Exporta los logs como archivo para soporte técnico
 */
export function exportErrorLogs(): void {
  const logs = getErrorLogsFromStorage();
  const blob = new Blob([JSON.stringify(logs, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `spmsystem-errors-${new Date().toISOString()}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Formatea un ErrorLog para mostrar en UI de desarrollo
 */
export function formatErrorLogForDisplay(log: ErrorLog): string {
  return `
Código: ${log.code}
Fecha: ${new Date(log.timestamp).toLocaleString()}
URL: ${log.url}
Mensaje: ${log.message}
Sesión: ${log.sessionId}
${log.userId ? `Usuario: ${log.userId}` : ''}
`.trim();
}
