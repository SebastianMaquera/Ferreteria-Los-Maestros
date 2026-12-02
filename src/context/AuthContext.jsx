// Desarrollado por: Camilo Alarcón (src/context/AuthContext.jsx)
import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

const TOKEN_KEY = 'token';
const USUARIO_KEY = 'usuarioActivo';

export function AuthProvider({ children }) {
    const [usuario, setUsuario] = useState(() => {
        const guardado = localStorage.getItem(USUARIO_KEY);
        return guardado ? JSON.parse(guardado) : null;
    });
    const [cargando, setCargando] = useState(false);

    useEffect(() => {
        if (usuario) {
            localStorage.setItem(USUARIO_KEY, JSON.stringify(usuario));
        } else {
            localStorage.removeItem(USUARIO_KEY);
        }
    }, [usuario]);

    const iniciarSesion = async (correo, password) => {
        setCargando(true);
        try {
            const { data } = await api.post('/api/auth/login', { correo, password });
            localStorage.setItem(TOKEN_KEY, data.accessToken);
            setUsuario(data.usuario);
            return { exito: true, usuario: data.usuario };
        } catch (error) {
            return { exito: false, mensaje: 'Credenciales inválidas' };
        } finally {
            setCargando(false);
        }
    };

    const logout = () => {
        localStorage.removeItem(TOKEN_KEY);
        setUsuario(null);
    };

    const rol = (usuario?.rol || '').toUpperCase();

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