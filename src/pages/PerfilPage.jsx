// Desarrollado por: Jonathan Ulloa (src/pages/PerfilPage.jsx)

import React from 'react';
import { Container, Card, Row, Col, Button, Badge, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { MainLayout } from '../components/templates/MainLayout';
import { useAuth } from '../context/AuthContext';

export function PerfilPage() {
    const navigate = useNavigate();
    const { usuario, logout } = useAuth();

    const handleCerrarSesion = () => {
        if (logout) {
            logout();
        }
        navigate('/');
    };

    return (
        <MainLayout>
            <div className="bg-light py-5 min-vh-100">
                <Container>
                    <Row className="justify-content-center">
                        <Col md={10} lg={7}>
                            <Card className="shadow-sm border-0 overflow-hidden">
                                <Card.Header className="bg-dark text-white py-3 border-bottom border-warning border-3 d-flex justify-content-between align-items-center">
                                    <h4 className="fw-bold text-warning mb-0">📋 Mi Perfil</h4>
                                    {usuario?.rol && (
                                        <Badge
                                            bg={
                                                usuario.rol === 'admin'
                                                    ? 'danger'
                                                    : usuario.rol === 'vendedor'
                                                        ? 'warning'
                                                        : 'info'
                                            }
                                            text={usuario.rol === 'vendedor' ? 'dark' : undefined}
                                            className="text-uppercase"
                                        >
                                            {usuario.rol}
                                        </Badge>
                                    )}
                                </Card.Header>

                                <Card.Body className="p-4 bg-white">
                                    {!usuario ? (
                                        <div className="text-center py-4">
                                            <Alert variant="warning" className="fw-bold text-dark mb-4">
                                                Debes iniciar sesión para ver los datos de tu perfil.
                                            </Alert>
                                            <div className="d-flex justify-content-center gap-2">
                                                <Button
                                                    variant="dark"
                                                    className="fw-bold px-4"
                                                    onClick={() => navigate('/login')}
                                                >
                                                    Iniciar Sesión
                                                </Button>
                                                <Button
                                                    variant="warning"
                                                    className="fw-bold px-4 text-dark"
                                                    onClick={() => navigate('/registro')}
                                                >
                                                    Registrarse
                                                </Button>
                                            </div>
                                        </div>
                                    ) : (
                                        <>
                                            <div className="mb-4 pb-3 border-bottom">
                                                <h5 className="fw-bold text-dark mb-1">
                                                    {usuario.nombre || 'Usuario'}
                                                </h5>
                                                <small className="text-muted">{usuario.correo}</small>
                                            </div>

                                            <Row className="g-3 mb-4">
                                                <Col sm={6}>
                                                    <div className="p-3 bg-light rounded">
                                                        <small className="text-muted d-block">RUN</small>
                                                        <strong>{usuario.run || 'No registrado'}</strong>
                                                    </div>
                                                </Col>
                                                <Col sm={6}>
                                                    <div className="p-3 bg-light rounded">
                                                        <small className="text-muted d-block">Rol</small>
                                                        <strong className="text-capitalize">
                                                            {usuario.rol || 'cliente'}
                                                        </strong>
                                                    </div>
                                                </Col>
                                                <Col sm={6}>
                                                    <div className="p-3 bg-light rounded">
                                                        <small className="text-muted d-block">Región</small>
                                                        <strong>{usuario.region || 'No especificada'}</strong>
                                                    </div>
                                                </Col>
                                                <Col sm={6}>
                                                    <div className="p-3 bg-light rounded">
                                                        <small className="text-muted d-block">Comuna</small>
                                                        <strong>{usuario.comuna || 'No especificada'}</strong>
                                                    </div>
                                                </Col>
                                            </Row>

                                            <div className="d-flex flex-wrap justify-content-between gap-2 pt-3 border-top">
                                                <Button
                                                    variant="warning"
                                                    className="fw-bold text-dark"
                                                    onClick={() => navigate('/catalogo')}
                                                >
                                                    Ir al Catálogo
                                                </Button>
                                                <Button
                                                    variant="outline-danger"
                                                    className="fw-bold"
                                                    onClick={handleCerrarSesion}
                                                >
                                                    Cerrar Sesión
                                                </Button>
                                            </div>
                                        </>
                                    )}
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Container>
            </div>
        </MainLayout>
    );
}

export default PerfilPage;