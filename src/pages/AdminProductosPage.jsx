// Desarrollado por: Sebastián Maquera (src/pages/AdminProductosPage.jsx)

import React, { useState } from 'react';
import { Table, Button, Card, Badge, Modal, Form, Alert } from 'react-bootstrap';
import AdminLayout from '../components/templates/AdminLayout';
import { FormFieldGroup } from '../components/molecules/FormFieldGroup';
import { useProductos } from '../context/ProductosContext';
import { CATEGORIAS } from '../data/productos';

const CATEGORIAS_PRODUCTO = CATEGORIAS.filter((cat) => cat !== 'Todas');

const FORM_VACIO = {
    nombre: '',
    categoria: 'Herramientas',
    marca: '',
    precio: '',
    stock: ''
};

export function AdminProductosPage() {
    const { productos, agregarProducto, editarProducto, quitarProducto, restaurarProductos } = useProductos();

    const [showModal, setShowModal] = useState(false);
    const [idEditando, setIdEditando] = useState(null);
    const [productoBase, setProductoBase] = useState(null);
    const [form, setForm] = useState(FORM_VACIO);
    const [errorModal, setErrorModal] = useState('');
    const [alerta, setAlerta] = useState(null);
    const [productoAEliminar, setProductoAEliminar] = useState(null);
    const [guardando, setGuardando] = useState(false);
    const [eliminando, setEliminando] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const abrirCrear = () => {
        setIdEditando(null);
        setProductoBase(null);
        setForm(FORM_VACIO);
        setErrorModal('');
        setShowModal(true);
    };

    const abrirEditar = (producto) => {
        setIdEditando(producto.id);
        setProductoBase(producto);
        setForm({
            nombre: producto.nombre || '',
            categoria: producto.categoria || 'Herramientas',
            marca: producto.marca || '',
            precio: String(producto.precio ?? ''),
            stock: String(producto.stock ?? '')
        });
        setErrorModal('');
        setShowModal(true);
    };

    const handleGuardar = async (e) => {
        e.preventDefault();
        setErrorModal('');

        if (!form.nombre.trim()) {
            setErrorModal('El nombre del producto es obligatorio.');
            return;
        }
        if (!form.precio || Number(form.precio) <= 0) {
            setErrorModal('El precio debe ser mayor a $0.');
            return;
        }
        if (form.stock === '' || Number(form.stock) < 0) {
            setErrorModal('El stock no puede ser negativo.');
            return;
        }

        setGuardando(true);
        try {
            const payload = idEditando
                ? {
                      ...productoBase,
                      ...form,
                      precio: Number(form.precio),
                      precioVenta: Number(form.precio),
                      stock: Number(form.stock)
                  }
                : {
                      ...form,
                      precio: Number(form.precio),
                      precioVenta: Number(form.precio),
                      stock: Number(form.stock)
                  };

            const resultado = idEditando
                ? await editarProducto(idEditando, payload)
                : await agregarProducto(payload);

            if (!resultado?.exito) {
                setErrorModal(resultado?.mensaje || 'No se pudo guardar el producto.');
                return;
            }

            setShowModal(false);
            setAlerta({
                tipo: 'success',
                texto: idEditando
                    ? 'Producto actualizado con éxito en la base de datos.'
                    : 'Producto creado con éxito en la base de datos.'
            });
        } finally {
            setGuardando(false);
        }
    };

    const handleConfirmarEliminar = async () => {
        if (!productoAEliminar) return;
        setEliminando(true);
        try {
            const resultado = await quitarProducto(productoAEliminar.id);
            if (!resultado?.exito) {
                setAlerta({
                    tipo: 'danger',
                    texto: resultado?.mensaje || `No se pudo eliminar "${productoAEliminar.nombre}".`
                });
            } else {
                setAlerta({
                    tipo: 'success',
                    texto: `Producto "${productoAEliminar.nombre}" eliminado correctamente.`
                });
            }
        } finally {
            setEliminando(false);
            setProductoAEliminar(null);
        }
    };

    const handleRestaurar = async () => {
        await restaurarProductos();
        setAlerta({
            tipo: 'info',
            texto: 'Catálogo actualizado desde la base de datos.'
        });
    };

    return (
        <AdminLayout>
            <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">
                <div>
                    <h2 className="fw-bold text-dark mb-0">📦 Mantenedor de Productos</h2>
                    <p className="text-muted mb-0">Administración de inventario y precios</p>
                </div>
                <div className="d-flex gap-2">
                    <Button variant="outline-secondary" onClick={handleRestaurar}>
                        ↻ Actualizar catálogo
                    </Button>
                    <Button variant="success" className="fw-bold" onClick={abrirCrear}>
                        + Nuevo Producto
                    </Button>
                </div>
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
                                <th>Categoría</th>
                                <th>Precio</th>
                                <th>Stock</th>
                                <th className="text-end px-4">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {productos.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="text-center py-3 text-muted">
                                        No hay productos registrados.
                                    </td>
                                </tr>
                            ) : (
                                productos.map((prod) => (
                                    <tr key={prod.id}>
                                        <td><strong>#{prod.id}</strong></td>
                                        <td>{prod.nombre}</td>
                                        <td><Badge bg="secondary">{prod.categoria}</Badge></td>
                                        <td>${prod.precio?.toLocaleString('es-CL')}</td>
                                        <td>
                                            <Badge bg={prod.stock <= (prod.stockMinimo || 5) ? 'danger' : 'success'}>
                                                {prod.stock} un.
                                            </Badge>
                                        </td>
                                        <td className="text-end px-4">
                                            <div className="d-flex justify-content-end gap-2">
                                                <Button
                                                    variant="outline-primary"
                                                    size="sm"
                                                    onClick={() => abrirEditar(prod)}
                                                >
                                                    Editar
                                                </Button>
                                                <Button
                                                    variant="outline-danger"
                                                    size="sm"
                                                    onClick={() => setProductoAEliminar(prod)}
                                                >
                                                    Eliminar
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </Table>
                </Card.Body>
            </Card>

            {/* Modal para Crear / Editar Producto */}
            <Modal show={showModal} onHide={() => !guardando && setShowModal(false)} centered>
                <Modal.Header closeButton>
                    <Modal.Title className="fw-bold">
                        {idEditando ? 'Editar Producto' : 'Nuevo Producto'}
                    </Modal.Title>
                </Modal.Header>
                <Form onSubmit={handleGuardar} noValidate>
                    <Modal.Body>
                        {errorModal && <Alert variant="danger">{errorModal}</Alert>}

                        <FormFieldGroup
                            controlId="producto-nombre"
                            label="Nombre del Producto"
                            name="nombre"
                            value={form.nombre}
                            onChange={handleChange}
                        />
                        <FormFieldGroup
                            controlId="producto-marca"
                            label="Marca"
                            name="marca"
                            value={form.marca}
                            onChange={handleChange}
                        />
                        <Form.Group className="mb-3" controlId="producto-categoria">
                            <Form.Label className="fw-bold text-dark">Categoría</Form.Label>
                            <Form.Select name="categoria" value={form.categoria} onChange={handleChange}>
                                {CATEGORIAS_PRODUCTO.map((cat) => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </Form.Select>
                        </Form.Group>
                        <FormFieldGroup
                            controlId="producto-precio"
                            label="Precio ($)"
                            type="number"
                            name="precio"
                            value={form.precio}
                            onChange={handleChange}
                        />
                        <FormFieldGroup
                            controlId="producto-stock"
                            label={idEditando ? 'Stock' : 'Stock Inicial'}
                            type="number"
                            name="stock"
                            value={form.stock}
                            onChange={handleChange}
                        />
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={() => setShowModal(false)} disabled={guardando}>
                            Cancelar
                        </Button>
                        <Button variant="success" type="submit" disabled={guardando}>
                            {guardando ? 'Guardando...' : 'Guardar'}
                        </Button>
                    </Modal.Footer>
                </Form>
            </Modal>

            {/* Confirmación de eliminación mediante un modal propio */}
            <Modal show={productoAEliminar !== null} onHide={() => !eliminando && setProductoAEliminar(null)} centered>
                <Modal.Header closeButton>
                    <Modal.Title className="fw-bold">Eliminar producto</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    ¿Seguro que quieres eliminar <strong>{productoAEliminar?.nombre}</strong>?
                    Esta acción lo eliminará permanentemente si no tiene pedidos asociados.
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setProductoAEliminar(null)} disabled={eliminando}>
                        Cancelar
                    </Button>
                    <Button variant="danger" onClick={handleConfirmarEliminar} disabled={eliminando}>
                        {eliminando ? 'Eliminando...' : 'Eliminar'}
                    </Button>
                </Modal.Footer>
            </Modal>
        </AdminLayout>
    );
}

export default AdminProductosPage;
