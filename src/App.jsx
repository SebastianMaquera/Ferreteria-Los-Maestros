// Desarrollado por: Camilo Alarcón (src/App.jsx)

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CarritoProvider } from './context/CarritoContext';
import { ProductosProvider } from './context/ProductosContext';
import { ProtectedRoute } from './components/organisms/ProtectedRoute';

import Home from './pages/Home';
import CatalogoPage from './pages/CatalogoPage';
import DetalleProductoPage from './pages/DetalleProductoPage';
import LoginPage from './pages/LoginPage';
import RegistroPage from './pages/RegistroPage';
import ContactoPage from './pages/ContactoPage';
import NosotrosPage from './pages/NosotrosPage';
import BlogsPage from './pages/BlogsPage';
import NoEncontradaPage from './pages/NoEncontradaPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import AdminProductosPage from './pages/AdminProductosPage';
import AdminUsuariosPage from './pages/AdminUsuariosPage';
import AdminPedidosPage from './pages/AdminPedidosPage';
import AdminReportesPage from './pages/AdminReportesPage';
import { PerfilPage } from './pages/PerfilPage';

export default function App() {
  return (
    <AuthProvider>
      <CarritoProvider>
        <ProductosProvider>
          <BrowserRouter>
            <Routes>
              {/* Rutas Públicas */}
              <Route path="/" element={<Home />} />
              <Route path="/catalogo" element={<CatalogoPage />} />
              <Route path="/categoria/:nombre" element={<CatalogoPage />} />
              <Route path="/buscar/:texto" element={<CatalogoPage />} />
              <Route path="/producto/:id" element={<DetalleProductoPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/registro" element={<RegistroPage />} />
              <Route path="/contacto" element={<ContactoPage />} />
              <Route path="/nosotros" element={<NosotrosPage />} />
              <Route path="/blogs" element={<BlogsPage />} />
              <Route path="/perfil" element={<PerfilPage />} />

              {/* Rutas Privadas del Panel Administrador (roles en MAYÚSCULA: vienen del JWT) */}
              <Route
                path="/admin"
                element={
                  <ProtectedRoute rolesPermitidos={['ADMIN', 'VENDEDOR']}>
                    <AdminDashboardPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/productos"
                element={
                  <ProtectedRoute rolesPermitidos={['ADMIN', 'VENDEDOR']}>
                    <AdminProductosPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/pedidos"
                element={
                  <ProtectedRoute rolesPermitidos={['ADMIN', 'VENDEDOR']}>
                    <AdminPedidosPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/reportes"
                element={
                  <ProtectedRoute rolesPermitidos={['ADMIN', 'VENDEDOR']}>
                    <AdminReportesPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/usuarios"
                element={
                  <ProtectedRoute rolesPermitidos={['ADMIN']}>
                    <AdminUsuariosPage />
                  </ProtectedRoute>
                }
              />

              {/* Ruta 404 */}
              <Route path="*" element={<NoEncontradaPage />} />
            </Routes>
          </BrowserRouter>
        </ProductosProvider>
      </CarritoProvider>
    </AuthProvider>
  );
}