// Desarrollado por: Jonathan Ulloa
import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LoginForm } from './LoginForm';

describe('Pruebas Unitarias - LoginForm', () => {
    it('1. Debe mostrar mensajes de error si se envía el formulario vacío', () => {
        const mockLogin = vi.fn();
        render(<LoginForm onLogin={mockLogin} onNavegar={vi.fn()} />);

        fireEvent.click(screen.getByRole('button', { name: 'Iniciar Sesión' }));

        expect(screen.getByText('La contraseña es obligatoria.')).toBeInTheDocument();
        expect(mockLogin).not.toHaveBeenCalled();
    });

    it('2. Debe llamar a onLogin con correo y contraseña válidos', () => {
        const mockLogin = vi.fn().mockReturnValue({ exito: true });
        render(<LoginForm onLogin={mockLogin} onNavegar={vi.fn()} />);

        fireEvent.change(screen.getByLabelText('Correo Electrónico'), {
            target: { value: 'cliente@duoc.cl' }
        });
        fireEvent.change(screen.getByLabelText('Contraseña'), {
            target: { value: '123456' }
        });
        fireEvent.click(screen.getByRole('button', { name: 'Iniciar Sesión' }));

        expect(mockLogin).toHaveBeenCalledWith({
            correo: 'cliente@duoc.cl',
            password: '123456'
        });
    });

    it('3. Debe mostrar alerta de error si las credenciales son incorrectas', () => {
        const mockLogin = vi.fn().mockReturnValue({
            exito: false,
            mensaje: 'Credenciales inválidas'
        });
        render(<LoginForm onLogin={mockLogin} onNavegar={vi.fn()} />);

        fireEvent.change(screen.getByLabelText('Correo Electrónico'), {
            target: { value: 'cliente@duoc.cl' }
        });
        fireEvent.change(screen.getByLabelText('Contraseña'), {
            target: { value: 'malaclave' }
        });
        fireEvent.click(screen.getByRole('button', { name: 'Iniciar Sesión' }));

        expect(screen.getByText('Credenciales inválidas')).toBeInTheDocument();
    });

    it('4. Debe navegar a "/registro" al hacer clic en "Regístrate aquí"', () => {
        const mockNavegar = vi.fn();
        render(<LoginForm onLogin={vi.fn()} onNavegar={mockNavegar} />);

        fireEvent.click(screen.getByText('Regístrate aquí'));
        expect(mockNavegar).toHaveBeenCalledWith('/registro');
    });
});