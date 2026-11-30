// Desarrollado por: Camilo Alarcón (src/context/AuthContext.jsx)
import React, { createContext, useContext, useState, useEffect } from 'react';
import {
    obtenerUsuarioActivo,
    guardarUsuarioActivo,
    borrarUsuarioActivo
} from '../services/authService';
import { autenticarUsuario } from '../services/userService';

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

    const iniciarSesion = async (correo, password) => {
        setCargando(true);
        const resultado = autenticarUsuario(correo, password);
        setCargando(false);
        if (resultado.exito) {
            setUsuario(resultado.usuario);
        }
        return resultado;
    };

    const logout = () => {
        setUsuario(null);
    };

    const rol = (usuario?.rol || '').toLowerCase();

    return (
        <AuthContext.Provider
            value={{
                usuario,
                cargando,
                iniciarSesion,
                logout,
                esAdmin: rol === 'admin',
                esVendedor: rol === 'vendedor' || rol === 'admin'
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
