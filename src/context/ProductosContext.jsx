// Desarrollado por: Jonathan Ulloa (src/context/ProductosContext.jsx)

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
    obtenerProductos,
    crearProducto,
    actualizarProducto,
    eliminarProducto,
    restablecerProductos
} from '../services/productoService';

const ProductosContext = createContext();

export function ProductosProvider({ children }) {
    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);

    const recargar = useCallback(async () => {
        setCargando(true);
        try {
            const lista = await obtenerProductos();
            setProductos(Array.isArray(lista) ? lista : []);
        } catch (error) {
            console.error('Error al cargar productos:', error);
            setProductos([]);
        } finally {
            setCargando(false);
        }
    }, []);

    useEffect(() => {
        recargar();
    }, [recargar]);

    const agregarProducto = async (datos) => {
        const resultado = await crearProducto(datos);
        if (resultado.exito) await recargar();
        return resultado;
    };

    const editarProducto = async (id, cambios) => {
        const resultado = await actualizarProducto(id, cambios);
        if (resultado.exito) await recargar();
        return resultado;
    };

    const quitarProducto = async (id) => {
        const resultado = await eliminarProducto(id);
        if (resultado.exito) await recargar();
        return resultado;
    };

    const restaurarProductos = async () => {
        const lista = await restablecerProductos();
        setProductos(Array.isArray(lista) ? lista : []);
    };

    return (
        <ProductosContext.Provider
            value={{
                productos,
                cargando,
                recargar,
                agregarProducto,
                editarProducto,
                quitarProducto,
                restaurarProductos
            }}
        >
            {children}
        </ProductosContext.Provider>
    );
}

export function useProductos() {
    const context = useContext(ProductosContext);
    if (!context) {
        throw new Error('useProductos debe usarse dentro de un ProductosProvider');
    }
    return context;
}
