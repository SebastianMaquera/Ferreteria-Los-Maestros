// Desarrollado por: Jonathan Ulloa
import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { NavbarApp } from './NavbarApp';

describe('Pruebas Unitarias - NavbarApp', () => {
    it('1. Debe renderizar la marca y los enlaces principales', () => {
        render(<NavbarApp onNavegar={vi.fn()} onBuscar={vi.fn()} />);

        expect(screen.getByText('Los Maestros')).toBeInTheDocument();
        expect(screen.getByText('Inicio')).toBeInTheDocument();
        expect(screen.getByText('Catálogo')).toBeInTheDocument();
        expect(screen.getByText('Ingresar')).toBeInTheDocument();
    });

    it('2. Debe llamar a onNavegar con "/catalogo" al hacer clic en Catálogo', () => {
        const mockNavegar = vi.fn();
        render(<NavbarApp onNavegar={mockNavegar} onBuscar={vi.fn()} />);

        fireEvent.click(screen.getByText('Catálogo'));
        expect(mockNavegar).toHaveBeenCalledWith('/catalogo');
    });

    it('3. Debe llamar a onBuscar con el texto ingresado al enviar el formulario', () => {
        const mockBuscar = vi.fn();
        render(<NavbarApp onNavegar={vi.fn()} onBuscar={mockBuscar} />);

        const input = screen.getByPlaceholderText('Buscar productos...');
        fireEvent.change(input, { target: { value: 'Martillo' } });
        fireEvent.click(screen.getByRole('button', { name: 'Buscar' }));

        expect(mockBuscar).toHaveBeenCalledWith('Martillo');
    });

    it('4. Debe mostrar la cantidad del carrito y el nombre del usuario si está logueado', () => {
        render(
            <NavbarApp
                cantidadCarrito={3}
                usuario={{ nombre: 'Juan', rol: 'cliente' }}
                onNavegar={vi.fn()}
                onBuscar={vi.fn()}
            />
        );

        expect(screen.getByText('3')).toBeInTheDocument();
        expect(screen.getByText(/Juan/i)).toBeInTheDocument();
    });
});