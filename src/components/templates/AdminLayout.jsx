// Desarrollado por: Camilo Alarcón (src/components/templates/AdminLayout.jsx)

import React from 'react';
import { Row, Col, Container } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { AdminSidebar } from '../organisms/AdminSidebar';

export function AdminLayout(props) {
    const navigate = useNavigate();

    return (
        <Container fluid className="p-0">
            <Row className="g-0">
                <Col md={3} lg={2}>
                    <AdminSidebar onNavegar={navigate} />
                </Col>
                <Col md={9} lg={10} className="p-4 bg-light min-vh-100">
                    {props.children}
                </Col>
            </Row>
        </Container>
    );
}

export default AdminLayout;