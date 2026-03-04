# Catálogo de Códigos de Error - SPMSystem Frontend

Este documento contiene todos los códigos de error que pueden aparecer en la aplicación y su significado.

## Categorías

- **AC**: API Connection - Errores de conexión con el API
- **AU**: Authentication - Errores de autenticación
- **DT**: Data - Errores de validación y datos
- **UI**: User Interface - Errores de interfaz/renderizado
- **SY**: System - Errores del sistema
- **NT**: Network - Errores de red

---

## AC - API Connection

### AC-001: Sin conexión con el API
**Descripción:** No se puede establecer conexión con el servidor backend.

**Causas comunes:**
- El servidor backend no está corriendo
- URL del API incorrecta en variables de entorno
- Firewall bloqueando la conexión
- Red sin acceso a internet

**Solución:**
- Verificar que el backend esté corriendo en `http://localhost:8080`
- Revisar la variable `VITE_API_BASE_URL` en `.env`
- Verificar conectividad de red

---

### AC-002: Timeout de API
**Descripción:** El servidor no respondió dentro del tiempo límite (30 segundos).

**Causas comunes:**
- Servidor sobrecargado
- Consulta muy pesada
- Conexión lenta

**Solución:**
- Intentar nuevamente
- Verificar estado del servidor
- Revisar logs del backend

---

### AC-003: API no disponible
**Descripción:** El servidor respondió con error 503 (Service Unavailable).

**Causas comunes:**
- Servidor en mantenimiento
- Base de datos no disponible
- Dependencias del backend caídas (Redis, MySQL)

**Solución:**
- Esperar y reintentar
- Verificar estado de servicios del backend

---

### AC-004: Respuesta inválida del API
**Descripción:** El servidor respondió con datos en formato incorrecto.

**Causas comunes:**
- Versión incompatible entre frontend y backend
- Error en serialización de datos
- Corrupción de datos

**Solución:**
- Verificar versiones de frontend y backend
- Revisar logs del backend

---

## AU - Authentication

### AU-001: Token inválido o expirado
**Descripción:** El token de autenticación no es válido o ha expirado.

**Causas comunes:**
- Sesión expirada (token JWT caducado)
- Token corrupto en localStorage
- Usuario desactivado en el backend

**Solución:**
- La aplicación redirige automáticamente al login
- Iniciar sesión nuevamente

---

### AU-002: Credenciales incorrectas
**Descripción:** Email o contraseña incorrectos.

**Causas comunes:**
- Usuario ingresó credenciales erróneas
- Cuenta no existe

**Solución:**
- Verificar email y contraseña
- Contactar administrador si olvidó credenciales

---

### AU-003: Sin permisos
**Descripción:** El usuario no tiene permisos para realizar la acción.

**Causas comunes:**
- Rol de usuario insuficiente
- Intentando acceder a recurso restringido

**Solución:**
- Contactar administrador para solicitar permisos
- Usar cuenta con rol apropiado

---

## DT - Data

### DT-001: Error de validación
**Descripción:** Los datos ingresados no cumplen con los requisitos.

**Causas comunes:**
- Campos requeridos vacíos
- Formato de email inválido
- Números fuera de rango

**Solución:**
- Revisar mensajes de validación en el formulario
- Completar todos los campos requeridos
- Verificar formato de datos

---

### DT-002: Datos duplicados
**Descripción:** Intento de crear recurso que ya existe.

**Causas comunes:**
- Número de orden duplicado
- Email ya registrado

**Solución:**
- Verificar que el recurso no exista
- Usar identificador único diferente

---

### DT-003: Recurso no encontrado
**Descripción:** El recurso solicitado no existe.

**Causas comunes:**
- ID inválido o incorrecto
- Recurso fue eliminado
- URL incorrecta

**Solución:**
- Verificar ID del recurso
- Actualizar listado de recursos

---

## UI - User Interface

### UI-001: Error de renderizado
**Descripción:** Error al renderizar un componente de React.

**Causas comunes:**
- Datos con formato inesperado
- Componente recibió props inválidas
- Error en lógica del componente

**Solución:**
- Recargar la página
- Limpiar caché del navegador
- Reportar a soporte técnico

---

### UI-002: Error de navegación
**Descripción:** Error al navegar entre páginas.

**Causas comunes:**
- Ruta no existe
- Estado de navegación corrupto

**Solución:**
- Regresar al inicio
- Recargar la página

---

## SY - System

### SY-001: Error desconocido del sistema
**Descripción:** Error inesperado sin categoría específica.

**Causas comunes:**
- Bug en el código
- Condición no contemplada
- Error de terceros

**Solución:**
- Recargar la página
- Reportar a soporte técnico con el código de error

---

### SY-002: Memoria insuficiente
**Descripción:** El navegador se quedó sin memoria.

**Causas comunes:**
- Demasiadas pestañas abiertas
- Datos muy grandes en memoria
- Memory leak

**Solución:**
- Cerrar pestañas innecesarias
- Recargar la página
- Usar navegador diferente

---

## NT - Network

### NT-001: Sin conexión a internet
**Descripción:** No hay conectividad a internet.

**Causas comunes:**
- WiFi desconectado
- Cable de red desconectado
- Problemas con ISP

**Solución:**
- Verificar conexión a internet
- Reconectar WiFi/cable
- Contactar proveedor de internet

---

### NT-002: Error de CORS
**Descripción:** Política de CORS bloqueó la petición.

**Causas comunes:**
- Backend no configurado para permitir frontend
- URL de API incorrecta

**Solución:**
- Verificar configuración CORS en backend
- Contactar administrador del sistema

---

## Cómo usar este documento

1. **Para usuarios:** Busca el código de error que te apareció para entender qué pasó y cómo solucionarlo
2. **Para desarrolladores:** Usa estos códigos al lanzar errores en el código
3. **Para soporte:** Usa este catálogo para diagnosticar problemas reportados

## Contacto

Si ninguna solución funciona, contacta a soporte técnico con:
- Código de error
- Descripción de lo que estabas haciendo
- Navegador y versión que estás usando
