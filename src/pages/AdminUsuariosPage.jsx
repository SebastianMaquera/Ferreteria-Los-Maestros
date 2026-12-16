// Desarrollado por: Jonathan Ulloa (src/pages/AdminUsuariosPage.jsx)

import React, { useState, useEffect, useCallback } from 'react';
import { Table, Button, Card, Badge, Modal, Form, Alert } from 'react-bootstrap';
import AdminLayout from '../components/templates/AdminLayout';
import { FormFieldGroup } from '../components/molecules/FormFieldGroup';
import { REGIONES_Y_COMUNAS } from '../data/regiones';
import { useAuth } from '../context/AuthContext';
import api, { mensajeDeError } from '../services/api';
import { validarNombre, validarCorreoDuoc, validarRun, validarClave } from '../utils/validaciones';

const FORM_VACIO = {
    nombre: '',
    apellido: '',
    correo: '',
    run: '',
    password: '',
    rol: 'CLIENTE',
    region: 'Región de Coquimbo',
    tipoCliente: 'PARTICULAR'
};

export function AdminUsuariosPage() {
    const { usuario: usuarioActual } = useAuth();
    const [usuarios, setUsuarios] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editandoId, setEditandoId] = useState(null);
    const [alerta, setAlerta] = useState(null);
    const [errorModal, setErrorModal] = useState('');
    const [form, setForm] = useState(FORM_VACIO);
    const [usuarioAEliminar, setUsuarioAEliminar] = useState(null);
    const [eliminando, setEliminando] = useState(false);

    const cargarUsuarios = useCallback(async () => {
        setCargando(true);
        try {
            const { data } = await api.get('/api/admin/usuarios');
            setUsuarios(Array.isArray(data) ? data : []);
        } catch (error) {
            setAlerta({ tipo: 'danger', texto: mensajeDeError(error) });
        } finally {
            setCargando(false);
        }
    }, []);

    useEffect(() => {
        cargarUsuarios();
    }, [cargarUsuarios]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const abrirCrear = () => {
        setEditandoId(null);
        setForm(FORM_VACIO);
        setErrorModal('');
        setShowModal(true);
    };

    const abrirEditar = (u) => {
        setEditandoId(u.id);
        setForm({
            nombre: u.nombre || '',
            apellido: u.apellido || '',
            correo: u.correo || '',
            run: u.run || '',
            password: '',
            rol: String(u.rol || 'CLIENTE').toUpperCase(),
            region: u.region || 'Región de Coquimbo',
            tipoCliente: u.tipoCliente || 'PARTICULAR'
        });
        setErrorModal('');
        setShowModal(true);
    };

    const handleGuardar = async (e) => {
        e.preventDefault();
        setErrorModal('');

        if (!form.nombre.trim() || !form.apellido.trim() || !form.correo.trim()) {
            setErrorModal('Por favor, completa nombre, apellido y correo.');
            return;
        }
        if (!validarNombre(form.nombre) || !validarNombre(form.apellido)) {
            setErrorModal('Nombre y apellido solo deben contener letras (mínimo 3 caracteres).');
            return;
        }
        if (!validarCorreoDuoc(form.correo)) {
            setErrorModal('Ingresa un correo electrónico válido (ej: nombre@dominio.cl).');
            return;
        }

        try {
            if (editandoId) {
                await api.put(`/api/admin/usuarios/${editandoId}`, {
                    nombre: form.nombre.trim(),
                    apellido: form.apellido.trim(),
                    correo: form.correo.trim().toLowerCase(),
                    rol: String(form.rol).toUpperCase(),
                    region: form.region,
                    tipoCliente: form.tipoCliente
                });
                setAlerta({ tipo: 'success', texto: 'Usuario actualizado con éxito.' });
            } else {
                if (!form.run.trim() || !form.password) {
                    setErrorModal('RUN y contraseña son obligatorios al crear un usuario.');
                    return;
                }
                if (!validarRun(form.run)) {
                    setErrorModal('RUN inválido. Debe tener entre 8 y 9 caracteres sin puntos ni guión.');
                    return;
                }
                const errorClave = validarClave(form.password);
                if (errorClave) {
                    setErrorModal(errorClave);
                    return;
                }
                await api.post('/api/auth/register', {
                    run: form.run.trim().toUpperCase(),
                    nombre: form.nombre.trim(),
                    apellido: form.apellido.trim(),
                    correo: form.correo.trim().toLowerCase(),
                    password: form.password,
                    region: form.region,
                    tipoCliente: form.tipoCliente
                });
                setAlerta({ tipo: 'success', texto: 'Usuario creado con éxito.' });
            }
            setShowModal(false);
            setForm(FORM_VACIO);
            setEditandoId(null);
            await cargarUsuarios();
        } catch (error) {
            setErrorModal(mensajeDeError(error));
        }
    };

    const handleConfirmarEliminar = async () => {
        if (!usuarioAEliminar) return;
        setEliminando(true);
        try {
            await api.delete(`/api/admin/usuarios/${usuarioAEliminar.id}`);
            setAlerta({
                tipo: 'success',
                texto: `Usuario "${usuarioAEliminar.nombre}" desactivado correctamente (borrado lógico en BD).`
            });
            await cargarUsuarios();
        } catch (error) {
            setAlerta({ tipo: 'danger', texto: mensajeDeError(error) });
        } finally {
            setEliminando(false);
            setUsuarioAEliminar(null);
        }
    };

    return (
        <AdminLayout>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="fw-bold text-dark mb-0">👥 Mantenedor de Usuarios</h2>
                    <p className="text-muted mb-0">Gestión de clientes, vendedores y administradores</p>
                </div>
                <Button variant="primary" className="fw-bold" onClick={abrirCrear}>
                    + Nuevo Usuario
                </Button>
            </div>

            {alerta && (
                <Alert variant={alerta.tipo} dismissible onClose={() => setAlerta(null)}>
                    {alerta.texto}
                </Alert>
            )}

            <Card className="border-0 shadow-sm">
                <Card.Body className="p-0">
                    <Table responsive hover className="align-middle mb-0">
                        <thead className="bg-light">
                            <tr>
                                <th>ID</th>
                                <th>Nombre</th>
                                <th>Correo</th>
                                <th>RUN</th>
                                <th>Rol</th>
                                <th>Estado</th>
                                <th className="text-end">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {cargando ? (
                                <tr>
                                    <td colSpan="7" className="text-center py-3 text-muted">
                                        Cargando usuarios...
                                    </td>
                                </tr>
                            ) : usuarios.length === 0 ? (
                                <tr>
                                    <td colSpan="7" className="text-center py-3 text-muted">
                                        No hay usuarios registrados en el sistema.
                                    </td>
                                </tr>
                            ) : (
                                usuarios.map((u) => {
                                    const rolUpper = String(u.rol || '').toUpperCase();
                                    const estaActivo = u.activo !== false;
                                    const esMismoUsuario = usuarioActual?.correo?.toLowerCase() === u.correo?.toLowerCase();
                                    return (
                                        <tr key={u.id} className={!estaActivo ? 'text-muted table-light' : ''}>
                                            <td><strong>#{u.id}</strong></td>
                                            <td>{`${u.nombre || ''} ${u.apellido || ''}`.trim() || 'N/A'}</td>
                                            <td>{u.correo}</td>
                                            <td>{u.run || 'N/A'}</td>
                                            <td>
                                                <Badge bg={rolUpper === 'ADMIN' ? 'danger' : rolUpper === 'VENDEDOR' ? 'warning' : 'info'}>
                                                    {rolUpper}
                                                </Badge>
                                            </td>
                                            <td>
                                                <Badge bg={estaActivo ? 'success' : 'secondary'}>
                                                    {estaActivo ? 'Activo' : 'Inactivo'}
                                                </Badge>
                                            </td>
                                            <td className="text-end">
                                                <Button
                                                    variant="outline-primary"
                                                    size="sm"
                                                    className="me-2"
                                                    onClick={() => abrirEditar(u)}
                                                >
                                                    Editar
                                                </Button>
                                                <Button
                                                    variant="outline-danger"
                                                    size="sm"
                                                    disabled={!estaActivo || esMismoUsuario}
                                                    onClick={() => setUsuarioAEliminar(u)}
                                                >
                                                    {estaActivo ? 'Desactivar' : 'Inactivo'}
                                                </Button>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </Table>
                </Card.Body>
            </Card>

            <Modal show={showModal} onHide={() => setShowModal(false)} centered>
                <Modal.Header closeButton>
                    <Modal.Title className="fw-bold">{editandoId ? 'Editar Usuario' : 'Nuevo Usuario'}</Modal.Title>
                </Modal.Header>
                <Form onSubmit={handleGuardar} noValidate>
                    <Modal.Body>
                        {errorModal && <Alert variant="danger">{errorModal}</Alert>}

                        <FormFieldGroup
                            controlId="usuario-nombre"
                            label="Nombre"
                            name="nombre"
                            value={form.nombre}
                            onChange={handleChange}
                        />
                        <FormFieldGroup
                            controlId="usuario-apellido"
                            label="Apellido"
                            name="apellido"
                            value={form.apellido}
                            onChange={handleChange}
                        />
                        <FormFieldGroup
                            controlId="usuario-correo"
                            label="Correo Electrónico"
                            type="email"
                            name="correo"
                            value={form.correo}
                            onChange={handleChange}
                        />
                        {!editandoId && (
                            <>
                                <FormFieldGroup
                                    controlId="usuario-run"
                                    label="RUN"
                                    name="run"
                                    maxLength={9}
                                    value={form.run}
                                    onChange={handleChange}
                                />
                                <FormFieldGroup
                                    controlId="usuario-password"
                                    label="Contraseña"
                                    type="password"
                                    name="password"
                                    maxLength={10}
                                    helpText="Entre 8 y 10 caracteres."
                                    value={form.password}
                                    onChange={handleChange}
                                />
                            </>
                        )}
                        <Form.Group className="mb-3" controlId="usuario-region">
                            <Form.Label className="fw-bold text-dark">Región</Form.Label>
                            <Form.Select name="region" value={form.region} onChange={handleChange}>
                                {REGIONES_Y_COMUNAS.map((r) => (
                                    <option key={r.region} value={r.region}>{r.region}</option>
                                ))}
                            </Form.Select>
                        </Form.Group>
                        {editandoId && (
                            <Form.Group className="mb-3" controlId="usuario-rol">
                                <Form.Label className="fw-bold text-dark">Rol de Usuario</Form.Label>
                                <Form.Select name="rol" value={form.rol} onChange={handleChange}>
                                    <option value="CLIENTE">Cliente</option>
                                    <option value="VENDEDOR">Vendedor</option>
                                    <option value="ADMIN">Administrador</option>
                                </Form.Select>
                            </Form.Group>
                        )}
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={() => setShowModal(false)}>
                            Cancelar
                        </Button>
                        <Button variant="primary" type="submit">
                            Guardar Usuario
                        </Button>
                    </Modal.Footer>
                </Form>
            </Modal>

            <Modal show={usuarioAEliminar !== null} onHide={() => !eliminando && setUsuarioAEliminar(null)} centered>
                <Modal.Header closeButton>
                    <Modal.Title className="fw-bold">Desactivar usuario</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    ¿Seguro que deseas desactivar al usuario <strong>{usuarioAEliminar?.nombre} {usuarioAEliminar?.apellido || ''}</strong>?
                    Conservará su historial de pedidos en la base de datos pero no podrá iniciar sesión.
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setUsuarioAEliminar(null)} disabled={eliminando}>
                        Cancelar
                    </Button>
                    <Button variant="danger" onClick={handleConfirmarEliminar} disabled={eliminando}>
                        {eliminando ? 'Desactivando...' : 'Desactivar'}
                    </Button>
                </Modal.Footer>
            </Modal>
        </AdminLayout>
    );
}

export default AdminUsuariosPage;
