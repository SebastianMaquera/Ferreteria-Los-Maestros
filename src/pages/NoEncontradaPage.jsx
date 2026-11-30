// Desarrollado por: Jonathan Ulloa 
import React from 'react';
import { Container, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { MainLayout } from '../components/templates/MainLayout';

export default function NoEncontradaPage() {
    const navigate = useNavigate();

    return (
        <MainLayout>
            <Container className="my-5 text-center py-5">
                <h1 className="display-4 fw-bold text-warning">404</h1>
                <h2 className="fw-bold text-dark mb-3">Página no encontrada</h2>
                <p className="text-muted mb-4">
                    La dirección que buscas no existe en Ferretería Los Maestros.
                </p>
                <Button variant="warning" className="fw-bold text-dark" onClick={() => navigate('/')}>
                    Volver al inicio
                </Button>
            </Container>
        </MainLayout>
    );
}