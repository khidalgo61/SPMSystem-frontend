import { Component, type ErrorInfo, type ReactNode } from 'react';
import { logError } from '../utils/errorLogger';
import { getErrorInfo } from '../types/errors';
import type { ErrorCode } from '../types/errors';
import { activeTheme } from '../themes';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  errorCode: ErrorCode | null;
}

export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      errorCode: null,
    };
  }

  static getDerivedStateFromError(): Partial<State> {
    // Establecer código de error por defecto para errores de renderizado
    return {
      hasError: true,
      errorCode: 'UI-001',
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Loguear el error con el código establecido en getDerivedStateFromError
    const errorCode: ErrorCode = this.state.errorCode || 'UI-001';
    logError(errorCode, error, undefined, errorInfo.componentStack ?? undefined);
  }

  handleReload = () => {
    window.location.reload();
  };

  handleGoHome = () => {
    window.location.href = '/';
  };

  handleCopyCode = () => {
    if (this.state.errorCode) {
      navigator.clipboard.writeText(this.state.errorCode);
      alert('Código de error copiado al portapapeles');
    }
  };

  handleContactSupport = () => {
    const subject = `Error en ${activeTheme.appName} - Código: ${this.state.errorCode}`;
    const body = `Hola,

He encontrado un error en la aplicación ${activeTheme.appName}.

Código de error: ${this.state.errorCode}
Página: ${window.location.href}
Fecha: ${new Date().toLocaleString()}

Descripción de lo que estaba haciendo:
[Por favor describe qué estabas haciendo cuando ocurrió el error]

Navegador: ${navigator.userAgent}

Gracias.`;

    window.location.href = `mailto:${activeTheme.supportEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  render() {
    if (this.state.hasError && this.state.errorCode) {
      const errorInfo = getErrorInfo(this.state.errorCode);

      return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center px-4 py-8">
          <div className="max-w-2xl w-full">
            {/* SVG Illustration */}
            <div className="mb-8 flex justify-center">
              <svg
                className="w-64 h-64"
                viewBox="0 0 400 400"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Background circle */}
                <circle cx="200" cy="200" r="180" fill="#EFF6FF" />

                {/* Computer monitor */}
                <rect x="100" y="140" width="200" height="140" rx="8" fill="#1E40AF" />
                <rect x="110" y="150" width="180" height="110" fill="#3B82F6" />

                {/* Error symbol on screen */}
                <circle cx="200" cy="205" r="30" fill="#EF4444" opacity="0.2" />
                <path
                  d="M200 185 L200 205 M200 215 L200 217"
                  stroke="#EF4444"
                  strokeWidth="6"
                  strokeLinecap="round"
                />

                {/* Monitor stand */}
                <rect x="180" y="280" width="40" height="30" fill="#1E40AF" />
                <rect x="150" y="310" width="100" height="8" rx="4" fill="#1E40AF" />

                {/* Support person */}
                <circle cx="320" cy="180" r="25" fill="#F59E0B" />
                <path
                  d="M320 205 Q310 230 300 250 L340 250 Q330 230 320 205Z"
                  fill="#F59E0B"
                />

                {/* Headset */}
                <path
                  d="M295 175 Q295 165 305 165 L335 165 Q345 165 345 175"
                  stroke="#1E40AF"
                  strokeWidth="4"
                  fill="none"
                />
                <circle cx="295" cy="180" r="8" fill="#1E40AF" />
                <circle cx="345" cy="180" r="8" fill="#1E40AF" />

                {/* Tools */}
                <path
                  d="M80 100 L90 110 M85 100 L95 110"
                  stroke="#9CA3AF"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx="350" cy="280" r="8" fill="#9CA3AF" />
                <rect x="345" y="288" width="10" height="20" fill="#9CA3AF" />
              </svg>
            </div>

            {/* Error message card */}
            <div className="bg-white rounded-2xl shadow-2xl p-8 text-center">
              <h1 className="text-3xl font-bold text-gray-900 mb-3">
                {errorInfo.title}
              </h1>

              <p className="text-lg text-gray-600 mb-6">
                {errorInfo.userMessage}
              </p>

              {/* Error code badge */}
              <div className="inline-flex items-center gap-2 bg-red-50 border-2 border-red-200 rounded-lg px-6 py-3 mb-8">
                <svg
                  className="w-5 h-5 text-red-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span className="text-sm font-medium text-gray-600">Código de error:</span>
                <span className="text-lg font-bold text-red-600 font-mono">
                  {this.state.errorCode}
                </span>
              </div>

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row gap-3 mb-4">
                <button
                  onClick={this.handleReload}
                  className="flex-1 bg-primary-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors shadow-md hover:shadow-lg"
                >
                  Recargar página
                </button>
                <button
                  onClick={this.handleGoHome}
                  className="flex-1 bg-gray-200 text-gray-900 px-6 py-3 rounded-lg font-medium hover:bg-gray-300 transition-colors"
                >
                  Ir al inicio
                </button>
              </div>

              {/* Secondary actions */}
              <div className="flex flex-col sm:flex-row gap-3 text-sm">
                <button
                  onClick={this.handleCopyCode}
                  className="flex-1 text-gray-600 hover:text-gray-900 underline"
                >
                  Copiar código de error
                </button>
                <button
                  onClick={this.handleContactSupport}
                  className="flex-1 text-primary-600 hover:text-primary-700 underline font-medium"
                >
                  Contactar soporte técnico
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
