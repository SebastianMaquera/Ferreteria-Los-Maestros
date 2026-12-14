// Desarrollado por: Jonathan Ulloa (src/components/organisms/CarritoModal.jsx)

import React, { useState } from 'react';
import { Modal, Table, Button, Alert } from 'react-bootstrap';
import { useCarrito } from '../../context/CarritoContext';
import { useAuth } from '../../context/AuthContext';
import { useProductos } from '../../context/ProductosContext';
import api, { mensajeDeError } from '../../services/api';

export function CarritoModal(props) {
    const { carrito, eliminarDelCarrito, actualizarCantidad, vaciarCarrito } = useCarrito();
    const { usuario } = useAuth();
    const { productos, recargar } = useProductos();
    const [mensaje, setMensaje] = useState(null);
    const [pedidoConfirmado, setPedidoConfirmado] = useState(null);
    const [procesando, setProcesando] = useState(false);

    const listaItems = carrito;

    const total = listaItems.reduce(
        (acc, item) => acc + (item.precio || 0) * (item.cantidad || 1),
        0
    );

    const handleCerrar = () => {
        setPedidoConfirmado(null);
        setMensaje(null);
        props.handleClose();
    };

    const handleExplorarCatalogo = () => {
        handleCerrar();
        if (props.onNavegar) {
            props.onNavegar('/catalogo');
        }
    };

    const handleFinalizarCompra = async () => {
        if (listaItems.length === 0) {
            setMensaje({ tipo: 'warning', texto: 'El carrito está vacío. Agrega productos antes de comprar.' });
            setTimeout(() => setMensaje(null), 3000);
            return;
        }

        if (!usuario) {
            setMensaje({
                tipo: 'warning',
                texto: '🔒 Debes iniciar sesión o registrarte para finalizar tu compra.',
                requiereAuth: true
            });
            return;
        }

        const sinStock = listaItems.find((item) => {
            const prod = productos.find((p) => String(p.id) === String(item.id));
            return !prod || (item.cantidad || 1) > (prod.stock || 0);
        });
        if (sinStock) {
            setMensaje({
                tipo: 'danger',
                texto: `❌ No hay stock suficiente de "${sinStock.nombre}". Ajusta la cantidad e intenta de nuevo.`
            });
            setTimeout(() => setMensaje(null), 3500);
            return;
        }

        setProcesando(true);
        setMensaje(null);
        try {
            const payload = {
                items: listaItems.map((item) => ({
                    codigoProducto: String(item.codigo || item.id),
                    cantidad: Number(item.cantidad || 1)
                }))
            };
            const { data } = await api.post('/api/pedidos', payload);
            await recargar();
            vaciarCarrito();
            setPedidoConfirmado(data);
        } catch (error) {
            setMensaje({
                tipo: 'danger',
                texto: `❌ ${mensajeDeError(error)}`
            });
        } finally {
            setProcesando(false);
        }
    };

    return (
        <Modal show={props.show} onHide={handleCerrar} size="lg" centered>
            <Modal.Header closeButton className="bg-primary text-white">
                <Modal.Title className="h5 fw-bold">🛒 Carrito de Compras</Modal.Title>
            </Modal.Header>
            <Modal.Body className="p-4">
                {mensaje && (
                    <Alert variant={mensaje.tipo} className="mb-3 text-center fw-bold py-3 text-dark">
                        <div className="mb-2">{mensaje.texto}</div>
                        {mensaje.requiereAuth && (
                            <div className="d-flex justify-content-center gap-2 mt-2">
                                <Button
                                    variant="dark"
                                    size="sm"
                                    onClick={() => {
                                        handleCerrar();
                                        props.onNavegar?.('/login');
                                    }}
                                >
                                    Iniciar Sesión
                                </Button>
                                <Button
                                    variant="warning"
                                    size="sm"
                                    className="fw-bold text-dark"
                                    onClick={() => {
                                        handleCerrar();
                                        props.onNavegar?.('/registro');
                                    }}
                                >
                                    Registrarse
                                </Button>
                            </div>
                        )}
                    </Alert>
                )}

                {pedidoConfirmado ? (
                    <div className="text-center py-4">
                        <Alert variant="success" className="mb-4">
                            <h5 className="fw-bold mb-2">
                                🎉 ¡Compra procesada con éxito!{pedidoConfirmado.id ? ` (Orden #${pedidoConfirmado.id})` : ''}
                            </h5>
                            <p className="mb-0">
                                Se ha registrado tu orden de pedido en el sistema. Gracias por comprar en Ferretería Los Maestros.
                            </p>
                        </Alert>
                        <Button variant="warning" className="fw-bold px-4 text-dark" onClick={handleCerrar}>
                            Seguir comprando
                        </Button>
                    </div>
                ) : listaItems.length > 0 ? (
                    <>
                        <Table responsive hover className="align-middle mb-4">
                            <thead className="bg-light">
                                <tr>
                                    <th>Producto</th>
                                    <th className="text-center">Cant.</th>
                                    <th className="text-end">Precio U.</th>
                                    <th className="text-end">Subtotal</th>
                                    <th className="text-center">Acción</th>
                                </tr>
                            </thead>
                            <tbody>
                                {listaItems.map((item) => {
                                    const cantidad = item.cantidad || 1;
                                    const subtotal = (item.precio || 0) * cantidad;
                                    return (
                                        <tr key={item.id}>
                                            <td>
                                                <strong className="d-block">{item.nombre}</strong>
                                                <small className="text-muted">{item.categoria}</small>
                                            </td>
                                            <td className="text-center">
                                                <div className="d-flex align-items-center justify-content-center gap-1">
                                                    <Button
                                                        variant="outline-secondary"
                                                        size="sm"
                                                        className="px-2 py-0 fw-bold"
                                                        onClick={() => actualizarCantidad(item.id, cantidad - 1)}
                                                        disabled={cantidad <= 1 || procesando}
                                                    >
                                                        -
                                                    </Button>
                                                    <span className="fw-bold px-2">{cantidad}</span>
                                                    <Button
                                                        variant="outline-secondary"
                                                        size="sm"
                                                        className="px-2 py-0 fw-bold"
                                                        onClick={() => actualizarCantidad(item.id, cantidad + 1)}
                                                        disabled={
                                                            procesando ||
                                                            cantidad >= (productos.find((p) => String(p.id) === String(item.id))?.stock ?? item.stock ?? Infinity)
                                                        }
                                                    >
                                                        +
                                                    </Button>
                                                </div>
                                            </td>
                                            <td className="text-end">${item.precio?.toLocaleString('es-CL')}</td>
                                            <td className="text-end fw-bold">${subtotal.toLocaleString('es-CL')}</td>
                                            <td className="text-center">
                                                <Button
                                                    variant="outline-danger"
                                                    size="sm"
                                                    onClick={() => eliminarDelCarrito(item.id)}
                                                    disabled={procesando}
                                                >
                                                    Eliminar
                                                </Button>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </Table>

                        <div className="d-flex justify-content-between align-items-center pt-2 border-top">
                            <h4 className="fw-bold mb-0">
                                Total: <span className="text-success">${total.toLocaleString('es-CL')}</span>
                            </h4>
                            <div className="d-flex gap-2">
                                <Button variant="outline-secondary" onClick={handleCerrar} disabled={procesando}>
                                    Seguir Comprando
                                </Button>
                                <Button
                                    variant="success"
                                    className="fw-bold px-4"
                                    onClick={handleFinalizarCompra}
                                    disabled={procesando}
                                >
                                    {procesando ? 'Procesando...' : 'Finalizar Compra'}
                                </Button>
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="text-center py-5">
                        <p className="text-muted fs-5 mb-3">Tu carrito está vacío.</p>
                        <Button variant="primary" className="fw-bold" onClick={handleExplorarCatalogo}>
                            Explorar Catálogo
                        </Button>
                    </div>
                )}
            </Modal.Body>
        </Modal>
    );
}

export default CarritoModal;
