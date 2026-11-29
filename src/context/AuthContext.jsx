// Desarrollado por: Camilo Alarcón (src/context/AuthContext.jsx)
import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';
import {
    obtenerUsuarioActivo,
    guardarUsuarioActivo,
    borrarUsuarioActivo,
    iniciarSesionApi
} from '../services/authService';

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [usuario, setUsuario] = useState(obtenerUsuarioActivo);
    const [cargando, setCargando] = useState(false);

    useEffect(() => {
        if (usuario) {
            guardarUsuarioActivo(usuario);
        } else {
            borrarUsuarioActivo();
        }
    }, [usuario]);

    useEffect(() => {
        const token = localStorage.getItem('authToken');
        if (!token) return;
        api.get('/api/usuarios/me')
            .then(({ data }) => setUsuario(data))
            .catch(() => setUsuario(null));
    }, []);

    // Devuelve { exito, mensaje?, usuario? } para que la interfaz muestre carga, éxito y error
    const iniciarSesion = async (correo, password) => {
        setCargando(true);
        const resultado = await iniciarSesionApi(correo, password);
        setCargando(false);
        if (resultado.exito) {
            setUsuario(resultado.usuario);
        }
        return resultado;
    };

    const logout = () => {
        setUsuario(null);
    };

    const rol = usuario?.rol; // ADMIN | VENDEDOR | CLIENTE (viene del backend)

    return (
        <AuthContext.Provider
            value={{
                usuario,
                cargando,
                iniciarSesion,
                logout,
                esAdmin: rol === 'ADMIN',
                esVendedor: rol === 'VENDEDOR' || rol === 'ADMIN'
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth debe usarse dentro de un AuthProvider');
    }
    return context;
}