# Grupo 2 - Ferretería Los Maestros

## Integrantes
- Camilo Alarcón (CamiloAlarcon23) (ca.alarconv@duocuc.cl)
- Sebastián Maquera (se.maquera@duocuc.cl)
- Jonathan Ulloa (ulloanjo2025) (jo.ulloan@duocuc.cl)

## Caso
Ferretería Los Maestros

## Descripción del caso
Plataforma web para la gestión comercial y control de inventarios de la Ferretería Los Maestros (La Serena). 
La aplicación permite la consulta de stock de más de 800 productos en tiempo real, reservas web mediante carrito de compras, 
gestión digital de cuentas corrientes para contratistas autorizados y alertas de reposición de stock mínimo para el dueño.

## Estructura del proyecto
Arquitectura Atomic Design + servicios con localStorage + contextos (React Context):
```
src/
├── components/
│   ├── atoms/          Input, ButtonSubmit, EtiquetaCategoria
│   ├── molecules/      FormFieldGroup, BuscadorProductos, TarjetaProducto
│   ├── organisms/      NavbarApp, FooterApp, LoginForm, CarritoModal, AdminSidebar, ProtectedRoute
│   └── templates/      MainLayout (páginas públicas), AdminLayout (panel admin)
├── pages/              Home, CatalogoPage, DetalleProductoPage, LoginPage, RegistroPage,
│                       ContactoPage, NosotrosPage, BlogsPage, AdminDashboardPage,
│                       AdminProductosPage, AdminUsuariosPage
├── context/            AuthContext, CarritoContext, ProductosContext
├── services/           authService, carritoService, productoService, userService (CRUD simulado con localStorage)
├── data/               productos.js (catálogo inicial), regiones.js
└── utils/              validaciones.js
```

## Tecnologías
- React (Vite)
- React Bootstrap
- Bootstrap 5
- Node.js / Ubuntu AWS EC2

## Cómo ejecutar el proyecto
```bash
npm install
npm run dev
```
## Material complementario
Carpeta pública de Google Drive con documentos oficiales (ERS Anexo 4 y Planilla Anexo 2):
```
https://docs.google.com/document/d/1gn2ftEl9BwI0thx5feYQeSx5lzhmrtxi4Wu2zjdwkgE/edit?tab=t.0
```
documentos oficial ERS V.2
```
https://docs.google.com/document/d/1_uHm3LJRTNMUy34ofkok5mum5eHaF2T0uRNIWdz2qEw/edit?usp=sharing
```
### Guarda los cambios y súbelo a GitHub:

Ejecuta en tu terminal de Ubuntu:

```bash
git clone <link_del_repositorio>
git add README.md
git commit -m "fix: corregir formato de bloque de codigo en arbol de carpetas del README"
git push
```

# Bitácora de Trabajo del Equipo

| Fecha | Integrante | Tareas Realizadas / Aportes |
| :--- | :--- | :--- |
| **05/10/2026** | Jonathan Ulloa | Creación e integración de NavbarApp y CatalogoPage. |
| **07/10/2026** | Sebastián Maquera | Configuración del repositorio y corrección de componentes. |
| **07/10/2026** | Camilo Alarcón | Estructuración inicial de formularios y vistas en /pages. |
| **13/10/2026** | Jonathan Ulloa | Instalación de React Router, mapa de rutas en App.jsx y vista Home. |
| **13/10/2026** | Sebastián Maquera | Desarrollo de DetalleProductoPage con useParams. |
| **13/10/2026** | Camilo Alarcón | Desarrollo de LoginPage con validación en React y actualización de bitácora en README. |
| **24/11/2026** | Sebastián Maquera | Se añade link del BACKEND en README.md |

### Registro de Contingencias
- Integrantes del equipo: Jonathan Ulloa, Sebastián Maquera y Camilo Alarcón.
- Conflictos de merge resueltos exitosamente en App.jsx y TarjetaProducto.jsx.

## Repositorios

- Frontend: https://github.com/SebastianMaquera/Ferreteria-Los-Maestros.git
- Backend: https://github.com/SebastianMaquera/Ferreteria-Los-Maestros-BACKEND.git

