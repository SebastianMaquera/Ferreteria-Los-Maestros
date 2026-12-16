import React, { useState } from 'react';
import { MainLayout } from '../components/templates/MainLayout';
import { Container, Row, Col, Card, Form, Alert, Badge, Button } from 'react-bootstrap';
import { FormFieldGroup } from '../components/molecules/FormFieldGroup';
import { ButtonSubmit } from '../components/atoms/ButtonSubmit';
import { validarCorreoDuoc, validarNombre } from '../utils/validaciones';

const ZONAS_COBERTURA = [
    'la serena',
    'coquimbo',
    'las compañías',
    'las companias',
    'peñuelas',
    'penuelas',
    'tierras blancas'
];

export function ContactoPage() {
    const [formData, setFormData] = useState({ nombre: '', correo: '', mensaje: '' });
    const [error, setError] = useState('');
    const [exito, setExito] = useState(false);
    const [sectorConsulta, setSectorConsulta] = useState('');
    const [resultadoCobertura, setResultadoCobertura] = useState(null);

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const verificarCobertura = (e) => {
        e.preventDefault();
        const texto = sectorConsulta.trim().toLowerCase();
        if (!texto) return;
        const cubierta = ZONAS_COBERTURA.some((z) => texto.includes(z));
        setResultadoCobertura(cubierta);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');
        setExito(false);
        if (!formData.nombre.trim() || !formData.correo.trim() || !formData.mensaje.trim()) {
            return setError('Por favor, completa todos los campos del formulario.');
        }
        if (!validarNombre(formData.nombre)) {
            return setError('El nombre solo debe contener letras (mínimo 3 caracteres).');
        }
        if (!validarCorreoDuoc(formData.correo)) {
            return setError('Ingresa un correo electrónico válido (ej: nombre@dominio.cl).');
        }
        if (formData.mensaje.trim().length > 500) {
            return setError('El mensaje no puede exceder los 500 caracteres.');
        }
        setExito(true);
        setFormData({ nombre: '', correo: '', mensaje: '' });
        setTimeout(() => setExito(false), 5000);
    };

    return (
        <MainLayout>
            <div className="bg-light pb-5 min-vh-100">
                <Container className="py-5">
                    <Row className="g-4 justify-content-center">
                        <Col lg={6}>
                            <Card className="shadow-sm border-0 overflow-hidden h-100">
                                <Card.Header className="bg-dark text-white text-center py-3 border-bottom border-warning border-3">
                                    <h4 className="fw-bold text-warning mb-0">✉️ Contáctanos · Los Maestros</h4>
                                </Card.Header>
                                <Card.Body className="p-4 bg-white">
                                    {error && <Alert variant="danger">{error}</Alert>}
                                    {exito && (
                                        <Alert variant="warning" className="fw-bold text-dark">
                                            ¡Mensaje enviado con éxito! Te responderemos a la brevedad.
                                        </Alert>
                                    )}
                                    <Form onSubmit={handleSubmit} noValidate>
                                        <FormFieldGroup
                                            controlId="contacto-nombre"
                                            label="Nombre Completo"
                                            name="nombre"
                                            placeholder="Tu nombre y apellido"
                                            value={formData.nombre}
                                            onChange={handleChange}
                                        />
                                        <FormFieldGroup
                                            controlId="contacto-correo"
                                            label="Correo Electrónico"
                                            type="email"
                                            name="correo"
                                            placeholder="ejemplo@duoc.cl"
                                            value={formData.correo}
                                            onChange={handleChange}
                                        />
                                        <FormFieldGroup
                                            controlId="contacto-mensaje"
                                            label="Consulta o Cotización"
                                            as="textarea"
                                            rows={4}
                                            name="mensaje"
                                            placeholder="Escribe tu consulta aquí..."
                                            value={formData.mensaje}
                                            onChange={handleChange}
                                            helpText={`Máximo 500 caracteres. (${formData.mensaje.length}/500)`}
                                        />
                                        <div className="mt-4">
                                            <ButtonSubmit text="Enviar Mensaje" variant="warning" size="lg" />
                                        </div>
                                    </Form>
                                </Card.Body>
                            </Card>
                        </Col>

                        <Col lg={6}>
                            <Card className="shadow-sm border-0 overflow-hidden h-100">
                                <Card.Header className="bg-dark text-white py-3 border-bottom border-warning border-3 d-flex justify-content-between align-items-center">
                                    <h5 className="fw-bold text-warning mb-0">📍 Sucursal y Cobertura de Despacho</h5>
                                    <Badge bg="success">La Serena</Badge>
                                </Card.Header>
                                <Card.Body className="p-4 bg-white d-flex flex-column justify-content-between">
                                    <div>
                                        <p className="mb-1">
                                            <strong>Casa Matriz:</strong> Av. Balmaceda 2450, La Serena, Región de Coquimbo.
                                        </p>
                                        <p className="small text-muted mb-3">
                                            Horario: Lunes a Viernes 08:30 - 18:30 hrs · Sábados 09:00 - 14:00 hrs.
                                        </p>
                                        <div className="ratio ratio-16x9 rounded overflow-hidden border mb-3">
                                            <iframe
                                                title="Mapa Ferretería Los Maestros La Serena"
                                                src="https://www.openstreetmap.org/export/embed.html?bbox=-71.262%2C-29.925%2C-71.235%2C-29.905&layer=mapnik&marker=-29.915%2C-71.248"
                                                loading="lazy"
                                            />
                                        </div>
                                        <Form onSubmit={verificarCobertura} className="bg-light p-3 rounded border">
                                            <Form.Label className="fw-bold small mb-2">
                                                🚚 Verificar Cobertura de Despacho a Obra
                                            </Form.Label>
                                            <div className="d-flex gap-2">
                                                <Form.Control
                                                    size="sm"
                                                    placeholder="Ej: La Serena, Coquimbo, Las Compañías..."
                                                    value={sectorConsulta}
                                                    onChange={(e) => setSectorConsulta(e.target.value)}
                                                />
                                                <Button type="submit" variant="dark" size="sm">
                                                    Validar
                                                </Button>
                                            </div>
                                            {resultadoCobertura !== null && (
                                                <Alert
                                                    variant={resultadoCobertura ? 'success' : 'warning'}
                                                    className="mt-2 mb-0 py-2 small fw-bold"
                                                >
                                                    {resultadoCobertura
                                                        ? '✅ ¡Zona cubierta! Despacho disponible directo a tu obra.'
                                                        : '⚠️ Fuera de zona automática (La Serena / Coquimbo). Disponible para Retiro en Tienda.'}
                                                </Alert>
                                            )}
                                        </Form>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Container>
            </div>
        </MainLayout>
    );
}

export default ContactoPage;