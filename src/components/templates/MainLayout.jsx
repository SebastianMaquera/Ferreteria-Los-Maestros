// Desarrollado por: Jonathan Ulloa

import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { NavbarApp } from '../organisms/NavbarApp';
import { FooterApp } from '../organisms/FooterApp';
import { CarritoModal } from '../organisms/CarritoModal';
import { useAuth } from '../../context/AuthContext';
import { useCarrito } from '../../context/CarritoContext';

export function MainLayout(props) {
    const navigate = useNavigate();
    const location = useLocation();
    const { usuario, logout } = useAuth();
    const { carrito } = useCarrito();
    const [showCarrito, setShowCarrito] = useState(false);

    const cantidadCarrito = carrito.reduce(
        (acc, item) => acc + (item.cantidad || 1),
        0
    );

    const handleNavegar = (ruta) => {
        navigate(ruta);
    };

    const handleBuscar = (termino) => {
        navigate(`/buscar/${encodeURIComponent(termino)}`);
    };

    return (
        <div className="d-flex flex-column min-vh-100 bg-light">
            <NavbarApp
                cantidadCarrito={props.cantidadCarrito ?? cantidadCarrito}
                usuario={props.usuario ?? usuario}
                onCerrarSesion={props.onCerrarSesion ?? logout}
                onNavegar={handleNavegar}
                onBuscar={handleBuscar}
                onAbrirCarrito={() => setShowCarrito(true)}
            />

            <main className="flex-grow-1">
                {props.children}
            </main>

            <FooterApp
                onNavegar={handleNavegar}
                rutaActual={location.pathname}
            />

            <CarritoModal
                show={showCarrito}
                handleClose={() => setShowCarrito(false)}
                onNavegar={handleNavegar}
            />
        </div>
    );
}

export default MainLayout;