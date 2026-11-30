// Desarrollado por: Jonathan Ulloa (src/pages/LoginPage.jsx)

import React from 'react';
import { MainLayout } from '../components/templates/MainLayout';
import { Container, Row, Col } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { LoginForm } from '../components/organisms/LoginForm';
import { useAuth } from '../context/AuthContext';

export function LoginPage() {
  const navigate = useNavigate();
  const { iniciarSesion } = useAuth();

  const handleLogin = async ({ correo, password }) => {
    const resultado = await iniciarSesion(correo, password);

    if (resultado.exito) {
      const rol = String(resultado.usuario?.rol || '').toUpperCase();
      navigate(rol === 'ADMIN' || rol === 'VENDEDOR' ? '/admin' : '/catalogo');
    }

    return resultado;
  };

  return (
    <MainLayout>
      <div className="bg-light pb-5 min-vh-100 d-flex align-items-center">
        <Container className="py-4">
          <Row className="justify-content-center">
            <Col md={8} lg={5}>
              <LoginForm onLogin={handleLogin} />
            </Col>
          </Row>
        </Container>
      </div>
    </MainLayout>
  );
}

export default LoginPage;
