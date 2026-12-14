import api, { mensajeDeError } from './api';
export async function crearPedido(itemsCarrito) {
    try {
        const payload = {
            items: itemsCarrito.map((item) => ({
                codigoProducto: item.codigo ?? item.id,
                cantidad: item.cantidad || 1
            }))
        };
        const { data } = await api.post('/api/pedidos', payload);
        return { exito: true, pedido: data };
    } catch (error) {
        return { exito: false, mensaje: mensajeDeError(error) };
    }
}
export async function obtenerMisPedidos() {
    try {
        const { data } = await api.get('/api/pedidos/mios');
        return { exito: true, pedidos: data };
    } catch (error) {
        return { exito: false, mensaje: mensajeDeError(error) };
    }
}