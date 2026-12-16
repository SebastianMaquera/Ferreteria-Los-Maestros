// Desarrollado por: Sebastián Maquera (src/components/organisms/AdminSidebar.jsx)

import React from 'react';
import { Nav, Button } from 'react-bootstrap';
import { useAuth } from '../../context/AuthContext';

export function AdminSidebar(props) {
    const { usuario, logout, esAdmin } = useAuth();

    function ir(evento, ruta) {
        evento.preventDefault();
        props.onNavegar(ruta);
    }

    const handleLogout = () => {
        logout();
        props.onNavegar('/login');
    };

    return (
        <div className="bg-dark text-white p-3 min-vh-100 d-flex flex-column justify-content-between">
            <div>
                <h5 className="fw-bold text-warning mb-4 px-2">⚙️ Panel Admin</h5>
                <div className="small text-secondary mb-3 px-2">
                    Hola, <strong>{usuario?.correo || 'Usuario'}</strong>
                    <br />
                    <span className="badge bg-primary text-uppercase mt-1">{usuario?.rol || 'admin'}</span>
                </div>
                <Nav className="flex-column gap-2">
                    <Nav.Link href="/admin" onClick={(e) => ir(e, '/admin')} className="text-white rounded px-2">
                        📊 Dashboard
                    </Nav.Link>
                    <Nav.Link href="/admin/productos" onClick={(e) => ir(e, '/admin/productos')} className="text-white rounded px-2">
                        📦 Mantenedor Productos
                    </Nav.Link>
                    <Nav.Link href="/admin/pedidos" onClick={(e) => ir(e, '/admin/pedidos')} className="text-white rounded px-2">
                        🚚 Gestión de Pedidos
                    </Nav.Link>
                    <Nav.Link href="/admin/reportes" onClick={(e) => ir(e, '/admin/reportes')} className="text-white rounded px-2">
                        📈 Reportes y Ventas
                    </Nav.Link>
                    {esAdmin && (
                        <Nav.Link href="/admin/usuarios" onClick={(e) => ir(e, '/admin/usuarios')} className="text-white rounded px-2">
                            👥 Mantenedor Usuarios
                        </Nav.Link>
                    )}
                    <Nav.Link href="/" onClick={(e) => ir(e, '/')} className="text-white-50 rounded px-2 mt-3">
                        ⬅️ Volver a la Tienda
                    </Nav.Link>
                </Nav>
            </div>
            <div>
                <Button variant="outline-danger" size="sm" className="w-100" onClick={handleLogout}>
                    Cerrar Sesión
                </Button>
            </div>
        </div>
    );
}

export default AdminSidebar;