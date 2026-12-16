import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { CarritoModal } from './CarritoModal';
import { useCarrito } from '../../context/CarritoContext';
import { useAuth } from '../../context/AuthContext';
import { useProductos } from '../../context/ProductosContext';
import api from '../../services/api';

vi.mock('../../context/CarritoContext', () => ({ useCarrito: vi.fn() }));
vi.mock('../../context/AuthContext', () => ({ useAuth: vi.fn() }));
vi.mock('../../context/ProductosContext', () => ({ useProductos: vi.fn() }));
vi.mock('../../services/api', async () => {
  const actual = await vi.importActual('../../services/api');
  return {
    ...actual,
    default: { post: vi.fn() }
  };
});

describe('Pruebas Unitarias - CarritoModal (Checkout y Reglas de Negocio)', () => {
  const mockEliminar = vi.fn();
  const mockActualizar = vi.fn();
  const mockVaciar = vi.fn();
  const mockRecargar = vi.fn().mockResolvedValue(undefined);
  const mockClose = vi.fn();
  const mockNavegar = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    useProductos.mockReturnValue({
      productos: [{ id: 'FER-001', stock: 10 }],
      recargar: mockRecargar
    });
  });

  it('1. Muestra estado vacío y permite navegar al catálogo', () => {
    useCarrito.mockReturnValue({
      carrito: [],
      eliminarDelCarrito: mockEliminar,
      actualizarCantidad: mockActualizar,
      vaciarCarrito: mockVaciar
    });
    useAuth.mockReturnValue({ usuario: null });

    render(<CarritoModal show={true} handleClose={mockClose} onNavegar={mockNavegar} />);

    expect(screen.getByText('Tu carrito está vacío.')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Explorar Catálogo' }));
    expect(mockNavegar).toHaveBeenCalledWith('/catalogo');
  });

  it('2. Exige iniciar sesión si un visitante intenta confirmar un pedido', () => {
    useCarrito.mockReturnValue({
      carrito: [{ id: 'FER-001', codigo: 'FER-001', nombre: 'Taladro Percutor', precio: 50000, cantidad: 1, stock: 10 }],
      eliminarDelCarrito: mockEliminar,
      actualizarCantidad: mockActualizar,
      vaciarCarrito: mockVaciar
    });
    useAuth.mockReturnValue({ usuario: null });

    render(<CarritoModal show={true} handleClose={mockClose} onNavegar={mockNavegar} />);

    fireEvent.click(screen.getByRole('button', { name: 'Confirmar Pedido' }));
    expect(screen.getByText(/Inicia sesión para comprar/i)).toBeInTheDocument();
    expect(api.post).not.toHaveBeenCalled();
  });

  it('3. Valida dirección obligatoria cuando se elige modalidad Despacho a Obra', () => {
    useCarrito.mockReturnValue({
      carrito: [{ id: 'FER-001', codigo: 'FER-001', nombre: 'Cemento 25kg', precio: 4500, cantidad: 2, stock: 10 }],
      eliminarDelCarrito: mockEliminar,
      actualizarCantidad: mockActualizar,
      vaciarCarrito: mockVaciar
    });
    useAuth.mockReturnValue({ usuario: { nombre: 'Juan', tipoCliente: 'PARTICULAR' } });

    render(<CarritoModal show={true} handleClose={mockClose} onNavegar={mockNavegar} />);

    fireEvent.change(screen.getByDisplayValue(/Retiro en Tienda/i), {
      target: { value: 'DESPACHO' }
    });
    fireEvent.click(screen.getByRole('button', { name: 'Confirmar Pedido' }));

    expect(screen.getByText(/Ingresa la dirección de obra para el despacho/i)).toBeInTheDocument();
    expect(api.post).not.toHaveBeenCalled();
  });

  it('4. Habilita Cuenta Corriente para Contratista, confirma pedido y despliega comprobante', async () => {
    useCarrito.mockReturnValue({
      carrito: [{ id: 'FER-001', codigo: 'FER-001', nombre: 'Sierra Circular', precio: 80000, cantidad: 1, stock: 10 }],
      eliminarDelCarrito: mockEliminar,
      actualizarCantidad: mockActualizar,
      vaciarCarrito: mockVaciar
    });
    useAuth.mockReturnValue({ usuario: { nombre: 'Constructora Norte', tipoCliente: 'CONTRATISTA' } });

    api.post.mockResolvedValueOnce({
      data: {
        id: 105,
        estado: 'CONFIRMADO',
        clienteNombre: 'Constructora Norte',
        modalidadEntrega: 'RETIRO',
        comunaEntrega: 'La Serena',
        direccionEntrega: 'Retiro en tienda La Serena',
        metodoPago: 'CUENTA_CORRIENTE',
        total: 80000,
        detalles: [{ nombreProducto: 'Sierra Circular', cantidad: 1, subtotal: 80000 }]
      }
    });

    render(<CarritoModal show={true} handleClose={mockClose} onNavegar={mockNavegar} />);

    fireEvent.change(screen.getByDisplayValue(/Contado/i), {
      target: { value: 'CUENTA_CORRIENTE' }
    });
    fireEvent.click(screen.getByRole('button', { name: 'Confirmar Pedido' }));

    await waitFor(() => {
      expect(screen.getByText(/¡Pedido confirmado! Comprobante #105/i)).toBeInTheDocument();
    });

    expect(api.post).toHaveBeenCalledWith(
      '/api/pedidos',
      expect.objectContaining({ metodoPago: 'CUENTA_CORRIENTE' })
    );
    expect(mockRecargar).toHaveBeenCalled();
    expect(mockVaciar).toHaveBeenCalled();
  });

  it('5. Muestra alerta de conflicto 409 (sobreventa) sin vaciar el carrito si falla el servidor', async () => {
    useCarrito.mockReturnValue({
      carrito: [{ id: 'FER-001', codigo: 'FER-001', nombre: 'Clavos 3"', precio: 2000, cantidad: 5, stock: 10 }],
      eliminarDelCarrito: mockEliminar,
      actualizarCantidad: mockActualizar,
      vaciarCarrito: mockVaciar
    });
    useAuth.mockReturnValue({ usuario: { nombre: 'Luis', tipoCliente: 'PARTICULAR' } });

    api.post.mockRejectedValueOnce({
      response: {
        status: 409,
        data: { mensaje: 'Stock insuficiente para FER-001' }
      }
    });

    render(<CarritoModal show={true} handleClose={mockClose} onNavegar={mockNavegar} />);
    fireEvent.click(screen.getByRole('button', { name: 'Confirmar Pedido' }));

    await waitFor(() => {
      expect(screen.getByText(/Stock insuficiente para FER-001/i)).toBeInTheDocument();
    });
    expect(mockVaciar).not.toHaveBeenCalled();
  });
});
