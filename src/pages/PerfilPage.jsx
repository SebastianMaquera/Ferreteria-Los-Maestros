import React, { useState, useEffect } from 'react';
import { Container, Card, Row, Col, Button, Badge, Alert, Table, Form, Modal } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { MainLayout } from '../components/templates/MainLayout';
import { useAuth } from '../context/AuthContext';
import api, { mensajeDeError } from '../services/api';

export function PerfilPage() {
    const navigate = useNavigate();
    const { usuario, logout } = useAuth();
    const [perfil, setPerfil] = useState(usuario);
    const [pedidos, setPedidos] = useState([]);
    const [saldoCC, setSaldoCC] = useState(0);
    const [editando, setEditando] = useState(false);
    const [form, setForm] = useState({ nombre: '', apellido: '', region: 'Coquimbo', tipoCliente: 'PARTICULAR' });
    const [msg, setMsg] = useState(null);
    const [comprobante, setComprobante] = useState(null);
    useEffect(() => {
        if (!usuario) return;
        api.get('/api/usuarios/me').then(({ data }) => {
            setPerfil(data);
            setForm({
                nombre: data.nombre || '',
                apellido: data.apellido || '',
                region: data.region || 'Coquimbo',
                tipoCliente: data.tipoCliente || 'PARTICULAR'
            });
        }).catch(() => {});
        api.get('/api/pedidos/mios').then(({ data }) => setPedidos(data || [])).catch(() => {});
        api.get('/api/pedidos/cuenta-corriente').then(({ data }) => setSaldoCC(data?.saldoPendiente || 0)).catch(() => {});
    }, [usuario]);

    const guardarPerfil = async (e) => {
        e.preventDefault();
        try {
            const { data } = await api.put('/api/usuarios/me', form);
            setPerfil(data);
            localStorage.setItem('usuarioActivo', JSON.stringify(data));
            setEditando(false);
            setMsg({ tipo: 'success', texto: 'Datos actualizados correctamente.' });
        } catch (err) {
            setMsg({ tipo: 'danger', texto: mensajeDeError(err) });
        }
    };
    const u = perfil || usuario;
    const esContratista = Boolean(u?.tipoCliente?.toUpperCase().includes('CONTRATISTA'));

    return (
        <MainLayout>
            <div className="bg-light py-5 min-vh-100">
                <Container>
                    <Row className="justify-content-center g-4">
                        <Col lg={9}>
                            <Card className="shadow-sm border-0 mb-4">
                                <Card.Header className="bg-dark text-white py-3 border-bottom border-warning border-3 d-flex justify-content-between align-items-center">
                                    <h4 className="fw-bold text-warning mb-0">📋 Mi Perfil · Los Maestros</h4>
                                    {u?.rol && <Badge bg="warning" text="dark" className="text-uppercase">{u.rol}</Badge>}
                                </Card.Header>
                                <Card.Body className="p-4">
                                    {msg && <Alert variant={msg.tipo} dismissible onClose={() => setMsg(null)}>{msg.texto}</Alert>}
                                    {!u ? (
                                        <div className="text-center py-4">
                                            <Alert variant="warning" className="fw-bold">Debes iniciar sesión para ver tu perfil.</Alert>
                                            <Button variant="dark" onClick={() => navigate('/login')}>Iniciar Sesión</Button>
                                        </div>
                                    ) : editando ? (
                                        <Form onSubmit={guardarPerfil}>
                                            <Row className="g-3 mb-3">
                                                <Col sm={6}><Form.Label className="small fw-bold">Nombre</Form.Label><Form.Control value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} required /></Col>
                                                <Col sm={6}><Form.Label className="small fw-bold">Apellido</Form.Label><Form.Control value={form.apellido} onChange={(e) => setForm({ ...form, apellido: e.target.value })} required /></Col>
                                                <Col sm={6}><Form.Label className="small fw-bold">Región</Form.Label><Form.Control value={form.region} onChange={(e) => setForm({ ...form, region: e.target.value })} required /></Col>
                                                <Col sm={6}><Form.Label className="small fw-bold">Tipo de Cliente</Form.Label>
                                                    <Form.Select value={form.tipoCliente} onChange={(e) => setForm({ ...form, tipoCliente: e.target.value })}>
                                                        <option value="PARTICULAR">Cliente Particular</option>
                                                        <option value="CONTRATISTA">Contratista (Cuenta Corriente)</option>
                                                    </Form.Select>
                                                </Col>
                                            </Row>
                                            <div className="d-flex gap-2">
                                                <Button type="submit" variant="success" size="sm">Guardar Cambios</Button>
                                                <Button variant="outline-secondary" size="sm" onClick={() => setEditando(false)}>Cancelar</Button>
                                            </div>
                                        </Form>
                                    ) : (
                                        <>
                                            <div className="d-flex justify-content-between align-items-start mb-3 pb-3 border-bottom">
                                                <div><h5 className="fw-bold mb-0">{u.nombre} {u.apellido}</h5><small className="text-muted">{u.correo}</small></div>
                                                <Button variant="outline-dark" size="sm" onClick={() => setEditando(true)}>✏️ Editar Perfil</Button>
                                            </div>
                                            <Row className="g-3 mb-3">
                                                <Col sm={4}><div className="p-2 bg-light rounded"><small className="text-muted d-block">RUN</small><strong>{u.run || 'N/A'}</strong></div></Col>
                                                <Col sm={4}><div className="p-2 bg-light rounded"><small className="text-muted d-block">Región</small><strong>{u.region || 'Coquimbo'}</strong></div></Col>
                                                <Col sm={4}><div className="p-2 bg-light rounded"><small className="text-muted d-block">Tipo Cliente</small><Badge bg={esContratista ? 'warning' : 'secondary'} text={esContratista ? 'dark' : undefined}>{u.tipoCliente || 'PARTICULAR'}</Badge></div></Col>
                                            </Row>
                                            {esContratista && (
                                                <Alert variant="warning" className="d-flex justify-content-between align-items-center mb-3">
                                                    <div><strong>🏗️ Cuenta Corriente Contratista</strong><div className="small">Condición: Pago pendiente a fin de mes</div></div>
                                                    <div className="text-end"><small className="d-block">Saldo Pendiente</small><strong className="fs-5 text-danger">${Number(saldoCC).toLocaleString('es-CL')}</strong></div>
                                                </Alert>
                                            )}
                                            <div className="d-flex justify-content-between pt-2 border-top">
                                                <Button variant="warning" className="fw-bold text-dark" onClick={() => navigate('/catalogo')}>Ir al Catálogo</Button>
                                                <Button variant="outline-danger" onClick={() => { logout?.(); navigate('/'); }}>Cerrar Sesión</Button>
                                            </div>
                                        </>
                                    )}
                                </Card.Body>
                            </Card>
                            {u && (
                                <Card className="shadow-sm border-0">
                                    <Card.Header className="bg-white py-3"><h5 className="fw-bold mb-0">🧾 Historial de Compras y Comprobantes</h5></Card.Header>
                                    <Card.Body>
                                        {pedidos.length === 0 ? <p className="text-muted mb-0">Aún no registras pedidos.</p> : (
                                            <Table responsive hover className="align-middle mb-0">
                                                <thead className="table-light"><tr><th>Orden</th><th>Fecha</th><th>Entrega</th><th>Pago</th><th>Estado</th><th className="text-end">Total</th><th></th></tr></thead>
                                                <tbody>
                                                    {pedidos.map((p) => (
                                                        <tr key={p.id}>
                                                            <td><strong>#{p.id}</strong></td>
                                                            <td className="small">{new Date(p.fechaCreacion).toLocaleDateString('es-CL')}</td>
                                                            <td className="small">{p.modalidadEntrega}</td>
                                                            <td className="small">{p.metodoPago === 'CUENTA_CORRIENTE' ? <Badge bg="warning" text="dark">Cta. Cte.</Badge> : 'Contado'}</td>
                                                            <td><Badge bg={p.estado === 'ANULADO' ? 'danger' : 'primary'}>{p.estado}</Badge></td>
                                                            <td className="text-end fw-bold">${Number(p.total).toLocaleString('es-CL')}</td>
                                                            <td className="text-end"><Button size="sm" variant="outline-dark" onClick={() => setComprobante(p)}>Comprobante</Button></td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </Table>
                                        )}
                                    </Card.Body>
                                </Card>
                            )}
                        </Col>
                    </Row>
                </Container>
            </div>
            <Modal show={Boolean(comprobante)} onHide={() => setComprobante(null)} centered>
                <Modal.Header closeButton className="bg-dark text-white"><Modal.Title className="h6 text-warning">Comprobante de Orden #{comprobante?.id}</Modal.Title></Modal.Header>
                <Modal.Body className="small">
                    {comprobante && (
                        <>
                            <p className="mb-1"><strong>Estado:</strong> {comprobante.estado} · <strong>Entrega:</strong> {comprobante.modalidadEntrega} ({comprobante.comunaEntrega})</p>
                            <p className="mb-2"><strong>Dirección:</strong> {comprobante.direccionEntrega}</p>
                            <Table size="sm" bordered><thead><tr><th>Producto</th><th>Cant.</th><th>Subtotal</th></tr></thead><tbody>
                                {(comprobante.detalles || []).map((d, i) => <tr key={i}><td>{d.nombreProducto}</td><td>{d.cantidad}</td><td>${Number(d.subtotal).toLocaleString('es-CL')}</td></tr>)}
                            </tbody></Table>
                            <div className="text-end fs-5 fw-bold text-success">Total: ${Number(comprobante.total).toLocaleString('es-CL')}</div>
                        </>
                    )}
                </Modal.Body>
            </Modal>
        </MainLayout>
    );
}
export default PerfilPage;
