import { describe, it, expect, vi, beforeEach } from 'vitest';
import api from './api';
import { obtenerProductos, crearProducto, actualizarProducto, eliminarProducto } from './productoService';

vi.mock('./api', () => ({
  default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() },
  mensajeDeError: (e) => e?.message || 'Error'
}));

describe('Pruebas Unitarias - Servicio de Productos (API REST)', () => {
  beforeEach(() => vi.clearAllMocks());

  it('11. Debe obtener y adaptar productos desde /api/productos', async () => {
    api.get.mockResolvedValueOnce({ data: [{ codigo: 'MC001', nombre: 'Martillo', categoria: 'Herramientas', precioVenta: 5000, stock: 10 }] });
    const lista = await obtenerProductos();
    expect(lista).toHaveLength(1);
    expect(lista[0].id).toBe('MC001');
  });

  it('12. Debe crear un producto válido vía POST', async () => {
    api.post.mockResolvedValueOnce({ data: { codigo: 'MC002', nombre: 'Taladro', categoria: 'Herramientas', precioVenta: 25990, stock: 5 } });
    const res = await crearProducto({ nombre: 'Taladro', categoria: 'Herramientas', precio: 25990, stock: 5 });
    expect(res.exito).toBe(true);
    expect(res.producto.precio).toBe(25990);
  });

  it('13. Debe manejar error del servidor al crear producto', async () => {
    api.post.mockRejectedValueOnce(new Error('El precio debe ser mayor a 0.'));
    const res = await crearProducto({ nombre: 'Sin precio', categoria: 'Pinturas', precio: 0, stock: 1 });
    expect(res.exito).toBe(false);
  });

  it('14. Debe actualizar precio y stock vía PUT', async () => {
    api.put.mockResolvedValueOnce({ data: { codigo: 'MC001', nombre: 'Martillo', categoria: 'Herramientas', precioVenta: 6500, stock: 12 } });
    const res = await actualizarProducto('MC001', { nombre: 'Martillo', categoria: 'Herramientas', precio: 6500, stock: 12 });
    expect(res.exito).toBe(true);
    expect(res.producto.precio).toBe(6500);
  });

  it('15. Debe eliminar un producto vía DELETE', async () => {
    api.delete.mockResolvedValueOnce({});
    const res = await eliminarProducto('MC001');
    expect(res.exito).toBe(true);
  });
});
