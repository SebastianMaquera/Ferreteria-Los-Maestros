// Desarrollado por: Jonathan Ulloa (src/components/organisms/ProtectedRoute.jsx)

import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export function ProtectedRoute(props) {
    const { usuario } = useAuth();
    const rolesPermitidos = props.rolesPermitidos || [];

    if (!usuario) {
        return <Navigate to="/login" replace />;
    }

    if (rolesPermitidos.length > 0 && !rolesPermitidos.includes(usuario.rol)) {
        return <Navigate to="/" replace />;
    }

    return props.children;
}

export default ProtectedRoute;