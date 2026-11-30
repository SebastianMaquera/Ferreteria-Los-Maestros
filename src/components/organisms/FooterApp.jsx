// Desarrollado por: Jonathan Ulloa

import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap';

export function FooterApp(props) {
    const [email, setEmail] = useState('');
    const [mensaje, setMensaje] = useState(null);

    useEffect(() => {
        setMensaje(null);
        setEmail('');
    }, [props.rutaActual]);

    const mostrarAlertaTemporal = (tipo, texto) => {
        setMensaje({ tipo, texto });
        setTimeout(() => {
            setMensaje(null);
        }, 3500);
    };

    const handleSubscribe = (e) => {
        e.preventDefault();

        if (email.trim() === '') {
            mostrarAlertaTemporal('warning', 'Por favor, ingresa tu correo electrónico.');
            return;
        }

        if (!email.includes('@') || !email.includes('.')) {
            mostrarAlertaTemporal('warning', 'Por favor, ingresa un correo electrónico válido.');
            return;
        }

        mostrarAlertaTemporal('success', `¡Gracias por suscribirte! Enviaremos nuestras ofertas a: ${email}`);
        setEmail('');
    };

    const enlaces = [
        { texto: 'Inicio', ruta: '/' },
        { texto: 'Catálogo Oficial', ruta: '/catalogo' },
        { texto: 'Nosotros', ruta: '/nosotros' },
        { texto: 'Blogs', ruta: '/blogs' },
        { texto: 'Contacto', ruta: '/contacto' },
    ];

    return (
        <footer className="bg-dark text-white pt-5 pb-3 mt-auto border-top border-warning border-3">
            <Container>
                <Row className="gy-4">
                    <Col md={4}>
                        <h5 className="fw-bold text-warning mb-3">🛠️ Ferretería Los Maestros</h5>
                        <p className="small text-secondary mb-3">
                            Soluciones integrales en materiales de construcción, herramientas, gasfitería y pinturas.
                        </p>
                        <p className="small text-secondary mb-1">📍 Av. Francisco de Aguirre 123, La Serena, Chile</p>
                        <p className="small text-secondary mb-0">✉️ contacto@losmaestros.cl</p>
                    </Col>

                    <Col md={4} className="text-md-center">
                        <h6 className="fw-bold text-light mb-3">Navegación Rápida</h6>
                        <ul className="list-unstyled mb-0 small d-flex flex-column gap-2 align-items-start align-items-md-center">
                            {enlaces.map((enlace) => (
                                <li key={enlace.ruta}>
                                    <Button
                                        variant="link"
                                        className="p-0 text-secondary text-decoration-none small"
                                        onClick={() => props.onNavegar(enlace.ruta)}
                                    >
                                        {enlace.texto}
                                    </Button>
                                </li>
                            ))}
                        </ul>
                    </Col>

                    <Col md={4}>
                        <h6 className="fw-bold text-light mb-3 text-md-end">Suscríbete al Newsletter</h6>

                        <Form className="d-flex gap-2" onSubmit={handleSubscribe} noValidate>
                            <Form.Control
                                type="email"
                                placeholder="Tu correo electrónico"
                                size="sm"
                                className="border-0 shadow-none"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                            <Button type="submit" variant="warning" size="sm" className="fw-bold text-dark px-3">
                                Suscribir
                            </Button>
                        </Form>

                        {mensaje && (
                            <Alert variant={mensaje.tipo} className="mt-3 py-2 px-3 small text-center mb-0 text-dark fw-bold">
                                {mensaje.texto}
                            </Alert>
                        )}

                        <p className="small text-secondary mt-2 text-start text-md-end">
                            Recibe ofertas exclusivas y novedades en tu correo.
                        </p>
                    </Col>
                </Row>

                <hr className="border-secondary my-4" />

                <Row>
                    <Col className="text-center">
                        <small className="text-secondary">
                            © 2026 Ferretería Los Maestros - La Serena, Chile. Todos los derechos reservados.
                        </small>
                    </Col>
                </Row>
            </Container>
        </footer>
    );
}