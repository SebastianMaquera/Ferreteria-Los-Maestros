// Desarrollado por: Sebastián Maquera 

import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Button, Card, Badge } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import { MainLayout } from '../components/templates/MainLayout';
import { TarjetaProducto } from '../components/molecules/TarjetaProducto';
import { BuscadorProductos } from '../components/molecules/BuscadorProductos';
import { CATEGORIAS } from '../data/productos';
import { useProductos } from '../context/ProductosContext';

export default function CatalogoPage() {
  const navigate = useNavigate();
  const params = useParams();
  const { productos } = useProductos();

  const [busqueda, setBusqueda] = useState(params.texto || '');

  // Sincroniza el input local si cambia el parámetro :texto en la URL
  useEffect(() => {
    setBusqueda(params.texto || '');
  }, [params.texto]);

  const categoriaActiva = params.nombre || 'Todas';

  const productosFiltrados = productos.filter((prod) => {
    const texto = busqueda.toLowerCase();
    const coincideTexto =
      prod.nombre.toLowerCase().includes(texto) ||
      prod.categoria.toLowerCase().includes(texto) ||
      (prod.marca && prod.marca.toLowerCase().includes(texto));

    const coincideCategoria =
      categoriaActiva === 'Todas' || prod.categoria === categoriaActiva;

    return coincideTexto && coincideCategoria;
  });

  const titulo = params.texto
    ? `Resultados para "${params.texto}"`
    : params.nombre
      ? params.nombre
      : 'Catálogo Oficial';

  const handleSeleccionarCategoria = (cat) => {
    if (cat === 'Todas') {
      navigate('/catalogo');
    } else {
      navigate(`/categoria/${encodeURIComponent(cat)}`);
    }
  };

  return (
    <MainLayout>
      <div className="bg-light pb-5 min-vh-100">
        <div className="bg-dark text-white py-4 mb-4 border-bottom border-warning border-3">
          <Container>
            <div className="text-center">
              <h1 className="fw-bold mb-2 text-white">{titulo}</h1>
              <p className="text-secondary mb-0">
                Encuentra los mejores productos y herramientas para tus proyectos
              </p>
            </div>
          </Container>
        </div>

        <Container>
          <Card className="border-0 shadow-sm p-3 mb-4 rounded-3 bg-white">
            <Row className="g-3 align-items-center">
              <Col xs={12}>
                <BuscadorProductos
                  valor={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                />
              </Col>
            </Row>

            <div className="d-flex flex-wrap gap-2 mt-3 pt-3 border-top">
              {CATEGORIAS.map((cat) => (
                <Button
                  key={cat}
                  variant={categoriaActiva === cat ? 'warning' : 'outline-dark'}
                  size="sm"
                  className={`fw-bold ${categoriaActiva === cat ? 'text-dark shadow-sm' : ''}`}
                  onClick={() => handleSeleccionarCategoria(cat)}
                >
                  {cat}
                </Button>
              ))}
            </div>
          </Card>

          <div className="d-flex justify-content-between align-items-center mb-3">
            <span className="text-muted small">
              Mostrando <strong>{productosFiltrados.length}</strong> productos
              {categoriaActiva !== 'Todas' && (
                <> en <Badge bg="warning" text="dark">{categoriaActiva}</Badge></>
              )}
            </span>
            {(categoriaActiva !== 'Todas' || busqueda) && (
              <Button
                variant="link"
                size="sm"
                className="text-danger p-0 text-decoration-none fw-bold"
                onClick={() => {
                  setBusqueda('');
                  navigate('/catalogo');
                }}
              >
                Limpiar Filtros
              </Button>
            )}
          </div>

          <Row className="gy-4">
            {productosFiltrados.length > 0 ? (
              productosFiltrados.map((prod) => (
                <Col key={prod.id} xs={12} sm={6} md={4} lg={3}>
                  <TarjetaProducto producto={prod} />
                </Col>
              ))
            ) : (
              <Col xs={12}>
                <div className="text-center py-5 bg-white rounded shadow-sm">
                  <span className="display-4 d-block mb-3">🔍</span>
                  <h4 className="fw-bold text-dark">No se encontraron productos</h4>
                  <p className="text-muted">
                    Intenta buscar con otros términos o selecciona otra categoría.
                  </p>
                  <Button
                    variant="warning"
                    className="fw-bold text-dark mt-2"
                    onClick={() => {
                      setBusqueda('');
                      navigate('/catalogo');
                    }}
                  >
                    Ver Todo el Catálogo
                  </Button>
                </div>
              </Col>
            )}
          </Row>
        </Container>
      </div>
    </MainLayout>
  );
}