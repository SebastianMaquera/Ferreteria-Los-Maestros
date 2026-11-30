// Desarrollado por: Jonathan Ulloa (src/components/organisms/NavbarApp.jsx)

import React, { useState } from 'react';
import { Navbar, Container, Nav, Form, Button, Badge, NavDropdown } from 'react-bootstrap';

export function NavbarApp(props) {
  const [busqueda, setBusqueda] = useState('');
  const rolUsuario = String(props.usuario?.rol || '').toUpperCase();

  const handleBuscar = (e) => {
    e.preventDefault();
    const termino = busqueda.trim();
    if (termino) {
      props.onBuscar(termino);
      setBusqueda('');
    }
  };

  const handleSalir = () => {
    if (props.onCerrarSesion) {
      props.onCerrarSesion();
    }
    props.onNavegar('/');
  };

  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top" className="shadow-sm border-bottom border-warning border-3 py-2">
      <Container>
        <Navbar.Brand
          href="/"
          onClick={(e) => {
            e.preventDefault();
            props.onNavegar('/');
          }}
          className="fw-bold d-flex align-items-center gap-2 me-4"
        >
          <img
            src="/img/logo.jpg"
            alt="Ferretería Los Maestros"
            width="40"
            height="40"
            className="rounded-circle object-fit-cover"
          />
          <span>Los Maestros</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbar-principal" />

        <Navbar.Collapse id="navbar-principal">
          <Nav className="me-auto ms-lg-3 gap-1">
            <Nav.Link onClick={() => props.onNavegar('/')}>Inicio</Nav.Link>
            <Nav.Link onClick={() => props.onNavegar('/catalogo')}>Catálogo</Nav.Link>
            <Nav.Link onClick={() => props.onNavegar('/nosotros')}>Nosotros</Nav.Link>
            <Nav.Link onClick={() => props.onNavegar('/blogs')}>Blogs</Nav.Link>
            <Nav.Link onClick={() => props.onNavegar('/contacto')}>Contacto</Nav.Link>
          </Nav>

          <Form className="d-flex me-lg-3 my-2 my-lg-0" onSubmit={handleBuscar}>
            <Form.Control
              type="search"
              placeholder="Buscar productos..."
              className="me-2 rounded-pill border-0 shadow-none"
              size="sm"
              aria-label="Buscar productos"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
            <Button variant="warning" type="submit" size="sm" className="rounded-pill px-3 fw-bold text-dark">
              Buscar
            </Button>
          </Form>

          <Nav className="align-items-lg-center gap-2">
            {props.usuario ? (
              <NavDropdown
                title={<span className="text-warning fw-bold">👤 {props.usuario.nombre}</span>}
                id="nav-dropdown-usuario"
                align="end"
              >
                {(rolUsuario === 'ADMIN' || rolUsuario === 'VENDEDOR') && (
                  <NavDropdown.Item onClick={() => props.onNavegar('/admin')}>
                    ⚙️ Panel Admin
                  </NavDropdown.Item>
                )}
                <NavDropdown.Item onClick={() => props.onNavegar('/perfil')}>
                  📋 Mi Perfil
                </NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item onClick={handleSalir} className="text-danger">
                  🚪 Cerrar Sesión
                </NavDropdown.Item>
              </NavDropdown>
            ) : (
              <>
                <Button
                  variant="outline-light"
                  size="sm"
                  className="rounded-pill px-3"
                  onClick={() => props.onNavegar('/login')}
                >
                  Ingresar
                </Button>
                <Button
                  variant="warning"
                  size="sm"
                  className="rounded-pill px-3 fw-bold text-dark"
                  onClick={() => props.onNavegar('/registro')}
                >
                  Registrarse
                </Button>
              </>
            )}

            <Button
              variant="outline-warning"
              size="sm"
              className="position-relative rounded-pill px-3 d-flex align-items-center gap-1"
              onClick={props.onAbrirCarrito}
            >
              <span>🛒</span>
              <span className="d-none d-xl-inline">Carrito</span>
              {props.cantidadCarrito > 0 && (
                <Badge bg="danger" pill className="ms-1">
                  {props.cantidadCarrito}
                </Badge>
              )}
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavbarApp;
