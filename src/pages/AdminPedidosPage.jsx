import React, { useState, useEffect } from 'react';
import { Card, Table, Badge, Form, Row, Col, Alert, Button, Modal } from 'react-bootstrap';
import AdminLayout from '../components/templates/AdminLayout';
import { useProductos } from '../context/ProductosContext';
import api, { mensajeDeError } from '../services/api';

const ESTADOS_PEDIDO = [
    'PENDIENTE',
    'EN_PREPARACION',
    'LISTO_PARA_RETIRO',
    'EN_DESPACHO',
    'ENTREGADO',
    'ANULADO'
];

export function AdminPedidosPage() {
    const { recargar: recargarProductos } = useProductos();
    const [pedidos, setPedidos] = useState([]);
    const [filtroEstado, setFiltroEstado] = useState('TODOS');
    const [busqueda, setBusqueda] = useState('');
    const [mensaje, setMensaje] = useState(null);
    const [actualizandoId, setActualizandoId] = useState(null);
    const [detallePedido, setDetallePedido] = useState(null);

    const cargarPedidos = async () => {
        try {
            const { data } = await api.get('/api/admin/pedidos');
            setPedidos(data || []);
        } catch (err) {
            setMensaje({ tipo: 'danger', texto: mensajeDeError(err) });
        }
    };

    useEffect(() => {
        cargarPedidos();
    }, []);

    const handleCambiarEstado = async (id, nuevoEstado) => {
        setActualizandoId(id);
        setMensaje(null);
        try {
            const { data } = await api.put(`/api/admin/pedidos/${id}/estado`, { estado: nuevoEstado });
            setPedidos((prev) => prev.map((p) => (p.id === id ? data : p)));
            if (nuevoEstado === 'ANULADO') {
                await recargarProductos();
            }
            setMensaje({ tipo: 'success', texto: `Pedido #${id} actualizado a ${nuevoEstado}.` });
        } catch (err) {
            setMensaje({ tipo: 'danger', texto: mensajeDeError(err) });
        } finally {
            setActualizandoId(null);
        }
    };

    const colorEstado = (estado) => {
        if (estado === 'ANULADO') return 'danger';
        if (estado === 'ENTREGADO') return 'success';
        if (estado === 'PENDIENTE') return 'warning';
        return 'primary';
    };

    const pedidosFiltrados = pedidos.filter((p) => {
        const coincideEstado = filtroEstado === 'TODOS' || p.estado === filtroEstado;
        const q = busqueda.trim().toLowerCase();
        const coincideTexto =
            !q ||
            String(p.id).includes(q) ||
            (p.clienteNombre || '').toLowerCase().includes(q) ||
            (p.clienteCorreo || '').toLowerCase().includes(q);
        return coincideEstado && coincideTexto;
    });

    return (
        <AdminLayout>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="fw-bold text-dark mb-0">🚚 Gestión de Pedidos y Despachos</h2>
                    <p className="text-muted mb-0">Actualiza estados de preparación, retiro en tienda y despacho a obra.</p>
                </div>
                <Button variant="outline-dark" size="sm" onClick={cargarPedidos}>
                    🔄 Actualizar
                </Button>
            </div>

            {mensaje && (
                <Alert variant={mensaje.tipo} dismissible onClose={() => setMensaje(null)}>
                    {mensaje.texto}
                </Alert>
            )}

            <Card className="border-0 shadow-sm p-3 mb-4">
                <Row className="g-2">
                    <Col md={7}>
                        <Form.Control
                            placeholder="Buscar por # orden, nombre o correo del cliente..."
                            value={busqueda}
                            onChange={(e) => setBusqueda(e.target.value)}
                        />
                    </Col>
                    <Col md={5}>
                        <Form.Select value={filtroEstado} onChange={(e) => setFiltroEstado(e.target.value)}>
                            <option value="TODOS">Todos los estados ({pedidos.length})</option>
                            {ESTADOS_PEDIDO.map((est) => (
                                <option key={est} value={est}>
                                    {est}
                                </option>
                            ))}
                        </Form.Select>
                    </Col>
                </Row>
            </Card>

            <Card className="border-0 shadow-sm">
                <Card.Body className="p-0">
                    <Table responsive hover className="align-middle mb-0">
                        <thead className="table-dark">
                            <tr>
                                <th># Orden</th>
                                <th>Cliente</th>
                                <th>Entrega</th>
                                <th>Pago</th>
                                <th className="text-end">Total</th>
                                <th>Estado Actual</th>
                                <th>Cambiar Estado</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {pedidosFiltrados.length === 0 ? (
                                <tr>
                                    <td colSpan={8} className="text-center py-4 text-muted">
                                        No hay pedidos que coincidan con el filtro.
                                    </td>
                                </tr>
                            ) : (
                                pedidosFiltrados.map((p) => (
                                    <tr key={p.id}>
                                        <td><strong>#{p.id}</strong></td>
                                        <td>
                                            <div className="fw-semibold">{p.clienteNombre}</div>
                                            <small className="text-muted">{p.clienteCorreo}</small>
                                        </td>
                                        <td className="small">
                                            <div><strong>{p.modalidadEntrega}</strong></div>
                                            <span className="text-muted">{p.comunaEntrega}</span>
                                        </td>
                                        <td className="small">
                                            {p.metodoPago === 'CUENTA_CORRIENTE' ? (
                                                <Badge bg="warning" text="dark">Cuenta Corriente</Badge>
                                            ) : (
                                                <Badge bg="secondary">Contado</Badge>
                                            )}
                                        </td>
                                        <td className="text-end fw-bold">
                                            ${Number(p.total).toLocaleString('es-CL')}
                                        </td>
                                        <td>
                                            <Badge bg={colorEstado(p.estado)} text={p.estado === 'PENDIENTE' ? 'dark' : undefined}>
                                                {p.estado}
                                            </Badge>
                                        </td>
                                        <td style={{ minWidth: '185px' }}>
                                            <Form.Select
                                                size="sm"
                                                value={p.estado}
                                                disabled={actualizandoId === p.id || p.estado === 'ANULADO'}
                                                onChange={(e) => handleCambiarEstado(p.id, e.target.value)}
                                            >
                                                {ESTADOS_PEDIDO.map((est) => (
                                                    <option key={est} value={est}>
                                                        {est}
                                                    </option>
                                                ))}
                                            </Form.Select>
                                        </td>
                                        <td className="text-end">
                                            <Button variant="outline-dark" size="sm" onClick={() => setDetallePedido(p)}>
                                                Detalle
                                            </Button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </Table>
                </Card.Body>
            </Card>

            <Modal show={Boolean(detallePedido)} onHide={() => setDetallePedido(null)} centered>
                <Modal.Header closeButton className="bg-dark text-white">
                    <Modal.Title className="h6 text-warning">Detalle Pedido #{detallePedido?.id}</Modal.Title>
                </Modal.Header>
                <Modal.Body className="small">
                    {detallePedido && (
                        <>
                            <p className="mb-1">
                                <strong>Cliente:</strong> {detallePedido.clienteNombre} ({detallePedido.tipoCliente})
                            </p>
                            <p className="mb-1">
                                <strong>Entrega:</strong> {detallePedido.modalidadEntrega} · {detallePedido.comunaEntrega}
                            </p>
                            <p className="mb-2">
                                <strong>Dirección:</strong> {detallePedido.direccionEntrega}
                            </p>
                            <Table size="sm" bordered>
                                <thead>
                                    <tr>
                                        <th>Producto</th>
                                        <th>Cant.</th>
                                        <th>Subtotal</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {(detallePedido.detalles || []).map((d, idx) => (
                                        <tr key={idx}>
                                            <td>{d.nombreProducto}</td>
                                            <td>{d.cantidad}</td>
                                            <td>${Number(d.subtotal).toLocaleString('es-CL')}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>
                            <div className="text-end fs-5 fw-bold text-success">
                                Total: ${Number(detallePedido.total).toLocaleString('es-CL')}
                            </div>
                        </>
                    )}
                </Modal.Body>
            </Modal>
        </AdminLayout>
    );
}

export default AdminPedidosPage;