import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';
import { useAuth } from '../../context/AuthContext';

vi.mock('../../context/AuthContext', () => ({
  useAuth: vi.fn()
}));

describe('Pruebas Unitarias - ProtectedRoute (Control de Roles)', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('1. Redirige a /login si no existe usuario autenticado', () => {
    useAuth.mockReturnValue({ usuario: null });

    render(
      <MemoryRouter initialEntries={['/admin']}>
        <Routes>
          <Route path="/login" element={<div>Pantalla Login</div>} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute rolesPermitidos={['ADMIN']}>
                <div>Panel Privado</div>
              </ProtectedRoute>
            }
          />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText('Pantalla Login')).toBeInTheDocument();
  });

  it('2. Redirige a / si el rol del usuario no está autorizado (ej. CLIENTE en /admin)', () => {
    useAuth.mockReturnValue({ usuario: { nombre: 'Pedro', rol: 'CLIENTE' } });

    render(
      <MemoryRouter initialEntries={['/admin']}>
        <Routes>
          <Route path="/" element={<div>Inicio Público</div>} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute rolesPermitidos={['ADMIN', 'VENDEDOR']}>
                <div>Panel Privado</div>
              </ProtectedRoute>
            }
          />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText('Inicio Público')).toBeInTheDocument();
  });

  it('3. Permite el acceso cuando el usuario tiene un rol autorizado', () => {
    useAuth.mockReturnValue({ usuario: { nombre: 'Ana', rol: 'ADMIN' } });

    render(
      <MemoryRouter initialEntries={['/admin']}>
        <Routes>
          <Route
            path="/admin"
            element={
              <ProtectedRoute rolesPermitidos={['ADMIN']}>
                <div>Panel Privado</div>
              </ProtectedRoute>
            }
          />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText('Panel Privado')).toBeInTheDocument();
  });

  it('4. Permite el acceso a cualquier usuario autenticado si no se restringen roles', () => {
    useAuth.mockReturnValue({ usuario: { nombre: 'Carlos', rol: 'CLIENTE' } });

    render(
      <MemoryRouter initialEntries={['/perfil']}>
        <Routes>
          <Route
            path="/perfil"
            element={
              <ProtectedRoute>
                <div>Mi Perfil</div>
              </ProtectedRoute>
            }
          />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText('Mi Perfil')).toBeInTheDocument();
  });
});
