import { describe, it, expect, beforeEach } from 'vitest';
import {
  obtenerUsuarioActivo,
  guardarUsuarioActivo,
  borrarUsuarioActivo
} from './authService';

describe('Pruebas Unitarias - authService (Persistencia de Sesión)', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('1. Guarda y recupera correctamente el usuario activo en localStorage', () => {
    const usuario = { id: 1, correo: 'admin@losmaestros.cl', rol: 'ADMIN' };
    guardarUsuarioActivo(usuario);

    expect(obtenerUsuarioActivo()).toEqual(usuario);
  });

  it('2. Retorna null cuando no hay sesión guardada', () => {
    expect(obtenerUsuarioActivo()).toBeNull();
  });

  it('3. Retorna null de forma segura si el JSON almacenado está corrupto', () => {
    localStorage.setItem('usuarioActivo', '{json-invalido');
    expect(obtenerUsuarioActivo()).toBeNull();
  });

  it('4. Elimina el usuario activo al cerrar sesión', () => {
    guardarUsuarioActivo({ id: 2, correo: 'cliente@losmaestros.cl', rol: 'CLIENTE' });
    borrarUsuarioActivo();

    expect(obtenerUsuarioActivo()).toBeNull();
  });
});
