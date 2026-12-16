import React, { useState } from 'react';
import { Modal, Table, Button, Alert, Form, Row, Col, Badge, Card } from 'react-bootstrap';
import { useCarrito } from '../../context/CarritoContext';
import { useAuth } from '../../context/AuthContext';
import { useProductos } from '../../context/ProductosContext';
import api, { mensajeDeError } from '../../services/api';

const COMUNAS_COBERTURA = ['La Serena', 'Coquimbo', 'Las Compañías', 'Peñuelas', 'Tierras Blancas'];
export function CarritoModal(props) {
    const { carrito, eliminarDelCarrito, actualizarCantidad, vaciarCarrito } = useCarrito();
    const { usuario } = useAuth();
    const { productos, recargar } = useProductos();
    const [mensaje, setMensaje] = useState(null);
    const [pedidoConfirmado, setPedidoConfirmado] = useState(null);
    const [procesando, setProcesando] = useState(false);
    const [modalidadEntrega, setModalidadEntrega] = useState('RETIRO');
    const [comunaEntrega, setComunaEntrega] = useState('La Serena');
    const [direccionEntrega, setDireccionEntrega] = useState('');
    const [metodoPago, setMetodoPago] = useState('CONTADO');
    const listaItems = carrito;
    const esContratista = Boolean(usuario?.tipoCliente?.toUpperCase().includes('CONTRATISTA'));
    const total = listaItems.reduce((acc, item) => acc + (item.precio || 0) * (item.cantidad || 1), 0);
    const handleCerrar = () => { setPedidoConfirmado(null); setMensaje(null); props.handleClose(); };
    const handleExplorarCatalogo = () => { handleCerrar(); props.onNavegar?.('/catalogo'); };

    const handleFinalizarCompra = async () => {
        if (listaItems.length === 0) return setMensaje({ tipo: 'warning', texto: 'El carrito está vacío.' });
        if (!usuario) return setMensaje({ tipo: 'warning', texto: '🔒 Inicia sesión para comprar.', requiereAuth: true });
        if (modalidadEntrega === 'DESPACHO' && !direccionEntrega.trim()) {
            return setMensaje({ tipo: 'danger', texto: '❌ Ingresa la dirección de obra para el despacho.' });
        }
        setProcesando(true); setMensaje(null);
        try {
            const { data } = await api.post('/api/pedidos', {
                items: listaItems.map((i) => ({ codigoProducto: String(i.codigo || i.id), cantidad: Number(i.cantidad || 1) })),
                modalidadEntrega,
                direccionEntrega: modalidadEntrega === 'DESPACHO' ? direccionEntrega.trim() : 'Retiro en tienda La Serena',
                comunaEntrega,
                metodoPago: esContratista ? metodoPago : 'CONTADO'
            });
            await recargar(); vaciarCarrito(); setPedidoConfirmado(data);
        } catch (error) { setMensaje({ tipo: 'danger', texto: `❌ ${mensajeDeError(error)}` }); }
        finally { setProcesando(false); }
    };
    return (
        <Modal show={props.show} onHide={handleCerrar} size="lg" centered>
            <Modal.Header closeButton className="bg-dark text-white border-bottom border-warning border-3">
                <Modal.Title className="h5 fw-bold text-warning">🛒 Cotización y Pedido · Los Maestros</Modal.Title>
            </Modal.Header>
            <Modal.Body className="p-4">
                {mensaje && (
                    <Alert variant={mensaje.tipo} className="mb-3 text-center fw-bold text-dark">
                        <div>{mensaje.texto}</div>
                        {mensaje.requiereAuth && (
                            <div className="d-flex justify-content-center gap-2 mt-2">
                                <Button variant="dark" size="sm" onClick={() => { handleCerrar(); props.onNavegar?.('/login'); }}>Iniciar Sesión</Button>
                                <Button variant="warning" size="sm" className="fw-bold text-dark" onClick={() => { handleCerrar(); props.onNavegar?.('/registro'); }}>Registrarse</Button>
                            </div>
                        )}
                    </Alert>
                )}
                {pedidoConfirmado ? (
                    <div>
                        <Alert variant="success"><strong>🎉 ¡Pedido confirmado! Comprobante #{pedidoConfirmado.id}</strong></Alert>
                        <Card className="border mb-3">
                            <Card.Header className="d-flex justify-content-between"><strong>Orden #{pedidoConfirmado.id}</strong><Badge bg="primary">{pedidoConfirmado.estado}</Badge></Card.Header>
                            <Card.Body className="small">
                                <p className="mb-1"><strong>Cliente:</strong> {pedidoConfirmado.clienteNombre} · <strong>Entrega:</strong> {pedidoConfirmado.modalidadEntrega} ({pedidoConfirmado.comunaEntrega})</p>
                                <p className="mb-2"><strong>Dirección:</strong> {pedidoConfirmado.direccionEntrega} · <strong>Pago:</strong> {pedidoConfirmado.metodoPago === 'CUENTA_CORRIENTE' ? 'Cuenta Corriente (fin de mes)' : 'Contado'}</p>
                                <Table size="sm" bordered><thead><tr><th>Producto</th><th>Cant.</th><th>Subtotal</th></tr></thead><tbody>
                                    {(pedidoConfirmado.detalles || []).map((d, idx) => <tr key={idx}><td>{d.nombreProducto}</td><td>{d.cantidad}</td><td>${Number(d.subtotal).toLocaleString('es-CL')}</td></tr>)}
                                </tbody></Table>
                                <div className="text-end fs-5 fw-bold text-success">Total: ${Number(pedidoConfirmado.total).toLocaleString('es-CL')}</div>
                            </Card.Body>
                        </Card>
                        <div className="d-flex justify-content-end gap-2">
                            <Button variant="outline-dark" onClick={() => { handleCerrar(); props.onNavegar?.('/perfil'); }}>Ver en Mi Perfil</Button>
                            <Button variant="warning" className="fw-bold text-dark" onClick={handleCerrar}>Cerrar</Button>
                        </div>
                    </div>
                ) : listaItems.length > 0 ? (
                    
                    <>
                        <Table responsive hover className="align-middle mb-3">
                            <thead className="bg-light"><tr><th>Producto</th><th className="text-center">Cant.</th><th className="text-end">Precio</th><th className="text-end">Subtotal</th><th></th></tr></thead>
                            <tbody>
                                {listaItems.map((item) => {
                                    const cant = item.cantidad || 1;
                                    const maxStock = productos.find((p) => String(p.id) === String(item.id))?.stock ?? item.stock ?? Infinity;
                                    return (
                                        <tr key={item.id}>
                                            <td><strong>{item.nombre}</strong></td>
                                            <td className="text-center">
                                                <Button variant="outline-secondary" size="sm" onClick={() => actualizarCantidad(item.id, cant - 1)} disabled={cant <= 1 || procesando}>-</Button>
                                                <span className="fw-bold px-2">{cant}</span>
                                                <Button variant="outline-secondary" size="sm" onClick={() => actualizarCantidad(item.id, cant + 1)} disabled={procesando || cant >= maxStock}>+</Button>
                                            </td>
                                            <td className="text-end">${item.precio?.toLocaleString('es-CL')}</td>
                                            <td className="text-end fw-bold">${((item.precio || 0) * cant).toLocaleString('es-CL')}</td>
                                            <td><Button variant="outline-danger" size="sm" onClick={() => eliminarDelCarrito(item.id)}>X</Button></td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </Table>
                        <Card className="bg-light border-0 p-3 mb-3">
                            <Row className="g-2">
                                <Col md={6}><Form.Label className="fw-bold small">Entrega</Form.Label>
                                    <Form.Select size="sm" value={modalidadEntrega} onChange={(e) => setModalidadEntrega(e.target.value)}>
                                        <option value="RETIRO">🏪 Retiro en Tienda (La Serena)</option>
                                        <option value="DESPACHO">🚚 Despacho a Obra (La Serena)</option>
                                    </Form.Select>
                                </Col>
                                <Col md={6}><Form.Label className="fw-bold small">Pago</Form.Label>
                                    <Form.Select size="sm" value={metodoPago} onChange={(e) => setMetodoPago(e.target.value)}>
                                        <option value="CONTADO">💵 Contado / Transferencia</option>
                                        {esContratista && <option value="CUENTA_CORRIENTE">🏗️ Cuenta Corriente (Fin de mes)</option>}
                                    </Form.Select>
                                </Col>
                                {modalidadEntrega === 'DESPACHO' && (
                                    <>
                                        <Col md={5}><Form.Select size="sm" value={comunaEntrega} onChange={(e) => setComunaEntrega(e.target.value)}>
                                            {COMUNAS_COBERTURA.map((c) => <option key={c} value={c}>{c} (Con cobertura)</option>)}
                                            <option value="Fuera de zona">Otra comuna (Sin cobertura)</option>
                                        </Form.Select></Col>
                                        <Col md={7}><Form.Control size="sm" placeholder="Dirección exacta de obra" value={direccionEntrega} onChange={(e) => setDireccionEntrega(e.target.value)} /></Col>
                                    </>
                                )}
                            </Row>
                        </Card>
                        <div className="d-flex justify-content-between align-items-center pt-2 border-top">
                            <h4 className="fw-bold mb-0">Total: <span className="text-success">${total.toLocaleString('es-CL')}</span></h4>
                            <Button variant="success" className="fw-bold px-4" onClick={handleFinalizarCompra} disabled={procesando}>{procesando ? 'Procesando...' : 'Confirmar Pedido'}</Button>
                        </div>
                    </>
                ) : (
                    <div className="text-center py-4"><p className="text-muted">Tu carrito está vacío.</p><Button variant="primary" onClick={handleExplorarCatalogo}>Explorar Catálogo</Button></div>
                )}
            </Modal.Body>
        </Modal>
    );
}
export default CarritoModal;
