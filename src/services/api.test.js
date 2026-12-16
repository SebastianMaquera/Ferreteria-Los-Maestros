import { describe, it, expect, beforeEach } from 'vitest';
import api, { mensajeDeError } from './api';

describe('Pruebas Unitarias - api.js (Interceptores JWT y Errores)', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('1. Inyecta cabecera Authorization Bearer cuando existe token en localStorage', () => {
    localStorage.setItem('token', 'jwt-token-prueba-123');
    const interceptorReq = api.interceptors.request.handlers[0].fulfilled;

    const config = interceptorReq({ headers: {} });
    expect(config.headers.Authorization).toBe('Bearer jwt-token-prueba-123');
  });

  it('2. No agrega cabecera Authorization si no hay token guardado', () => {
    const interceptorReq = api.interceptors.request.handlers[0].fulfilled;

    const config = interceptorReq({ headers: {} });
    expect(config.headers.Authorization).toBeUndefined();
  });

  it('3. Limpia token y usuarioActivo ante respuesta 401 Unauthorized', async () => {
    localStorage.setItem('token', 'token-expirado');
    localStorage.setItem('usuarioActivo', JSON.stringify({ correo: 'user@losmaestros.cl' }));
    const interceptorResError = api.interceptors.response.handlers[0].rejected;

    await expect(interceptorResError({ response: { status: 401 } })).rejects.toBeDefined();
    expect(localStorage.getItem('token')).toBeNull();
    expect(localStorage.getItem('usuarioActivo')).toBeNull();
  });

  it('4. Conserva la sesión ante errores de negocio distintos de 401 (ej. 409)', async () => {
    localStorage.setItem('token', 'token-vigente');
    const interceptorResError = api.interceptors.response.handlers[0].rejected;

    await expect(interceptorResError({ response: { status: 409 } })).rejects.toBeDefined();
    expect(localStorage.getItem('token')).toBe('token-vigente');
  });

  it('5. Formatea mensajes de validación de campos, respuestas del servidor y errores genéricos', () => {
    expect(
      mensajeDeError({
        response: {
          data: {
            mensaje: 'Datos inválidos',
            errores: { correo: 'Formato incorrecto', run: 'RUN duplicado' }
          }
        }
      })
    ).toBe('Datos inválidos: Formato incorrecto | RUN duplicado');

    expect(mensajeDeError({ response: { data: { mensaje: 'Stock insuficiente' } } })).toBe('Stock insuficiente');
    expect(mensajeDeError({ response: { data: 'Error plano' } })).toBe('Error plano');
    expect(mensajeDeError({})).toBe('Ocurrió un error inesperado al comunicarse con el servidor.');
  });
});
