import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Table, Badge, Alert, Button } from 'react-bootstrap';
import AdminLayout from '../components/templates/AdminLayout';
import api, { mensajeDeError } from '../services/api';

export function AdminReportesPage() {
    const [reporte, setReporte] = useState(null);
    const [error, setError] = useState('');
    const [cargando, setCargando] = useState(true);

    const cargarReportes = async () => {
        setCargando(true);
        setError('');
        try {
            const { data } = await api.get('/api/admin/pedidos/reportes');
            setReporte(data);
        } catch (err) {
            setError(mensajeDeError(err));
        } finally {
            setCargando(false);
        }
    };

    useEffect(() => {
        cargarReportes();
    }, []);

    return (
        <AdminLayout>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="fw-bold text-dark mb-0">📈 Reportes de Ventas e Historial</h2>
                    <p className="text-muted mb-0">
                        Consolidado de ingresos, productos más vendidos y cuentas corrientes de contratistas.
                    </p>
                </div>
                <Button variant="outline-dark" size="sm" onClick={cargarReportes} disabled={cargando}>
                    🔄 Actualizar
                </Button>
            </div>

            {error && <Alert variant="danger">{error}</Alert>}

            {reporte && (
                <>
                    <Row className="g-4 mb-4">
                        <Col md={4}>
                            <Card className="border-0 shadow-sm bg-dark text-white p-3">
                                <Card.Body>
                                    <Card.Title className="fs-6 text-uppercase text-warning fw-semibold">
                                        Pedidos Activos
                                    </Card.Title>
                                    <h3 className="display-5 fw-bold my-2">{reporte.totalPedidos ?? 0}</h3>
                                    <Card.Text className="small text-white-50">
                                        Órdenes válidas (excluye anuladas)
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>

                        <Col md={4}>
                            <Card className="border-0 shadow-sm bg-success text-white p-3">
                                <Card.Body>
                                    <Card.Title className="fs-6 text-uppercase fw-semibold">
                                        Ventas Totales
                                    </Card.Title>
                                    <h3 className="display-5 fw-bold my-2">
                                        ${Number(reporte.ventasTotales || 0).toLocaleString('es-CL')}
                                    </h3>
                                    <Card.Text className="small">Monto total facturado</Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>

                        <Col md={4}>
                            <Card className="border-0 shadow-sm bg-warning text-dark p-3">
                                <Card.Body>
                                    <Card.Title className="fs-6 text-uppercase fw-semibold">
                                        Cuentas Corrientes por Cobrar
                                    </Card.Title>
                                    <h3 className="display-5 fw-bold my-2">
                                        ${Number(reporte.saldoPendienteGlobal || 0).toLocaleString('es-CL')}
                                    </h3>
                                    <Card.Text className="small">Saldo pendiente contratistas (fin de mes)</Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>

                    <Row className="g-4">
                        <Col lg={5}>
                            <Card className="border-0 shadow-sm h-100">
                                <Card.Header className="bg-white py-3">
                                    <h5 className="fw-bold mb-0">🏆 Productos Más Vendidos</h5>
                                </Card.Header>
                                <Card.Body className="p-0">
                                    <Table responsive hover className="align-middle mb-0">
                                        <thead className="table-light">
                                            <tr>
                                                <th>Producto</th>
                                                <th className="text-center">Unidades</th>
                                                <th className="text-end">Total</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {(reporte.masVendidos || []).length === 0 ? (
                                                <tr>
                                                    <td colSpan={3} className="text-center py-4 text-muted">
                                                        Sin ventas registradas aún.
                                                    </td>
                                                </tr>
                                            ) : (
                                                reporte.masVendidos.map((prod) => (
                                                    <tr key={prod.codigoProducto}>
                                                        <td>
                                                            <div className="fw-semibold">{prod.nombreProducto}</div>
                                                            <small className="text-muted">{prod.codigoProducto}</small>
                                                        </td>
                                                        <td className="text-center">
                                                            <Badge bg="primary">{prod.unidadesVendidas}</Badge>
                                                        </td>
                                                        <td className="text-end fw-bold">
                                                            ${Number(prod.montoTotal).toLocaleString('es-CL')}
                                                        </td>
                                                    </tr>
                                                ))
                                            )}
                                        </tbody>
                                    </Table>
                                </Card.Body>
                            </Card>
                        </Col>

                        <Col lg={7}>
                            <Card className="border-0 shadow-sm h-100">
                                <Card.Header className="bg-white py-3">
                                    <h5 className="fw-bold mb-0">🧾 Historial de Compras por Cliente</h5>
                                </Card.Header>
                                <Card.Body className="p-0">
                                    <Table responsive hover className="align-middle mb-0">
                                        <thead className="table-light">
                                            <tr>
                                                <th>Cliente</th>
                                                <th>Tipo</th>
                                                <th className="text-center">Pedidos</th>
                                                <th className="text-end">Comprado</th>
                                                <th className="text-end">Saldo Cta. Cte.</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {(reporte.historialClientes || []).length === 0 ? (
                                                <tr>
                                                    <td colSpan={5} className="text-center py-4 text-muted">
                                                        Sin historial de clientes aún.
                                                    </td>
                                                </tr>
                                            ) : (
                                                reporte.historialClientes.map((cli) => (
                                                    <tr key={cli.clienteId}>
                                                        <td>
                                                            <div className="fw-semibold">{cli.clienteNombre}</div>
                                                            <small className="text-muted">{cli.clienteCorreo}</small>
                                                        </td>
                                                        <td>
                                                            <Badge
                                                                bg={cli.tipoCliente === 'CONTRATISTA' ? 'warning' : 'secondary'}
                                                                text={cli.tipoCliente === 'CONTRATISTA' ? 'dark' : undefined}
                                                            >
                                                                {cli.tipoCliente}
                                                            </Badge>
                                                        </td>
                                                        <td className="text-center">{cli.totalPedidos}</td>
                                                        <td className="text-end fw-bold">
                                                            ${Number(cli.montoComprado).toLocaleString('es-CL')}
                                                        </td>
                                                        <td className="text-end fw-bold text-danger">
                                                            ${Number(cli.saldoCuentaCorriente || 0).toLocaleString('es-CL')}
                                                        </td>
                                                    </tr>
                                                ))
                                            )}
                                        </tbody>
                                    </Table>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </>
            )}
        </AdminLayout>
    );
}

export default AdminReportesPage;