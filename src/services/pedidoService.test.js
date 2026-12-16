import { describe, it, expect, vi, beforeEach } from 'vitest';
import { crearPedido, obtenerMisPedidos } from './pedidoService';
import api from './api';

vi.mock('./api', async () => {
    const actual = await vi.importActual('./api');
    return { ...actual, default: { post: vi.fn(), get: vi.fn() } };
});

describe('Pruebas Unitarias - Servicio de Pedidos (EFT)', () => {
    beforeEach(() => vi.clearAllMocks());

    it('1. Debe crear un pedido correctamente enviando los ítems del carrito', async () => {
        api.post.mockResolvedValueOnce({ data: { id: 101, total: 25980, estado: 'PENDIENTE' } });
        const res = await crearPedido([{ codigo: 'FER-001', cantidad: 2 }, { id: 'FER-002' }]);
        expect(res.exito).toBe(true);
        expect(res.pedido.id).toBe(101);
    });

    it('2. Debe rechazar con mensaje claro ante conflicto de stock (409)', async () => {
        api.post.mockRejectedValueOnce({ response: { status: 409, data: { mensaje: 'Stock insuficiente.' } } });
        const res = await crearPedido([{ codigo: 'FER-001', cantidad: 999 }]);
        expect(res.exito).toBe(false);
        expect(res.mensaje).toContain('Stock insuficiente');
    });

    it('3. Debe obtener el historial de pedidos del cliente autenticado', async () => {
        api.get.mockResolvedValueOnce({ data: [{ id: 101, estado: 'ENTREGADO' }] });
        const res = await obtenerMisPedidos();
        expect(res.exito).toBe(true);
        expect(res.pedidos).toHaveLength(1);
    });
});