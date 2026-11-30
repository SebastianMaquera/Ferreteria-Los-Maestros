// Desarrollado por: Jonathan Ulloa (src/services/productoService.js)

import api, { mensajeDeError } from './api';

const adaptarProducto = (p) => ({
  id: p.codigo,
  codigo: p.codigo,
  nombre: p.nombre,
  categoria: p.categoria,
  subcategoria: p.subcategoria || 'General',
  marca: p.marca || '',
  unidad: p.unidad || 'Unidad',
  precio: Number(p.precioVenta),
  precioVenta: Number(p.precioVenta),
  precioCompra: p.precioCompra != null ? Number(p.precioCompra) : Number(p.precioVenta),
  stock: Number(p.stock ?? 0),
  stockMinimo: Number(p.stockMinimo ?? 5),
  destacado: Boolean(p.destacado),
  imagen: p.imagen || ''
});

const construirPayload = (datos, codigoForzado = null) => ({
  codigo: codigoForzado ?? (datos.codigo || datos.id || null),
  nombre: String(datos.nombre || '').trim(),
  categoria: datos.categoria,
  subcategoria: datos.subcategoria || 'General',
  marca: String(datos.marca || '').trim(),
  unidad: datos.unidad || 'Unidad',
  precioCompra:
    datos.precioCompra !== '' && datos.precioCompra != null
      ? Number(datos.precioCompra)
      : Number(datos.precio),
  precioVenta: Number(datos.precioVenta ?? datos.precio),
  stock: Number(datos.stock),
  stockMinimo:
    datos.stockMinimo !== '' && datos.stockMinimo != null
      ? Number(datos.stockMinimo)
      : 5,
  destacado: Boolean(datos.destacado),
  imagen: datos.imagen || ''
});

export const obtenerProductos = async () => {
  const { data } = await api.get('/api/productos');
  return Array.isArray(data) ? data.map(adaptarProducto) : [];
};

export const crearProducto = async (datos) => {
  try {
    const { data } = await api.post('/api/productos', construirPayload(datos));
    return {
      exito: true,
      mensaje: 'Producto creado correctamente.',
      producto: adaptarProducto(data)
    };
  } catch (error) {
    return { exito: false, mensaje: mensajeDeError(error) };
  }
};

export const actualizarProducto = async (id, cambios) => {
  try {
    const { data } = await api.put(
      `/api/productos/${id}`,
      construirPayload(cambios, id)
    );
    return {
      exito: true,
      mensaje: 'Producto actualizado correctamente.',
      producto: adaptarProducto(data)
    };
  } catch (error) {
    return { exito: false, mensaje: mensajeDeError(error) };
  }
};

export const eliminarProducto = async (id) => {
  try {
    await api.delete(`/api/productos/${id}`);
    return { exito: true, mensaje: 'Producto eliminado correctamente.' };
  } catch (error) {
    return { exito: false, mensaje: mensajeDeError(error) };
  }
};

export const restablecerProductos = async () => {
  return obtenerProductos();
};
