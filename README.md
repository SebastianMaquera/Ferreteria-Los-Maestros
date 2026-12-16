# Grupo 2 - Ferretería Los Maestros

## Integrantes
- Camilo Alarcón (CamiloAlarcon23) (ca.alarconv@duocuc.cl)
- Sebastián Maquera (SebastianMaquera) (se.maquera@duocuc.cl)
- Jonathan Ulloa (ulloanjo2025) (jo.ulloan@duocuc.cl)

## Caso
Ferretería Los Maestros (Forma E · EFT)

## Descripción del caso
Plataforma web fullstack para la gestión comercial y control de inventarios de la Ferretería Los Maestros (Casa Matriz: Av. Balmaceda 2450, La Serena). 
La aplicación permite la consulta de stock en tiempo real, cotizaciones y pedidos web con retiro en tienda o despacho según cobertura geográfica (La Serena / Coquimbo), 
gestión de cuenta corriente para contratistas autorizados, alertas de reposición de stock mínimo y reportes operativos por rol (`ADMIN`, `VENDEDOR`, `CLIENTE`).

## Estructura del proyecto
Arquitectura Atomic Design + servicios REST con Axios/JWT + contextos (React Context):
```text
src/
├── components/
│   ├── atoms/          Input, ButtonSubmit, EtiquetaCategoria
│   ├── molecules/      FormFieldGroup, BuscadorProductos, TarjetaProducto
│   ├── organisms/      NavbarApp, FooterApp, LoginForm, CarritoModal, AdminSidebar, ProtectedRoute
│   └── templates/      MainLayout (páginas públicas), AdminLayout (panel admin)
├── pages/              Home, CatalogoPage, DetalleProductoPage, LoginPage, RegistroPage,
│                       ContactoPage, NosotrosPage, BlogsPage, PerfilPage,
│                       AdminDashboardPage, AdminProductosPage, AdminPedidosPage,
│                       AdminReportesPage, AdminUsuariosPage, NoEncontradaPage
├── context/            AuthContext, CarritoContext, ProductosContext
├── services/           api.js (Axios + JWT), authService, carritoService, productoService, pedidoService, userService
├── data/               productos.js, regiones.js
└── utils/              validaciones.js
```

## Tecnologías
- React (Vite)
- React Router DOM & Axios
- React Bootstrap & Bootstrap 5
- Vitest & React Testing Library
- Node.js / Ubuntu AWS EC2

## Cómo ejecutar el proyecto
Configura opcionalmente `VITE_API_URL=http://98.91.99.212:8080` en un archivo `.env` local (por defecto apunta a `http://localhost:8080`):
```bash
npm install
npm run dev
```

### Ejecución de pruebas unitarias y cobertura
```bash
npx vitest run --coverage
```

## Material complementario y entregables EFT
- **Documentación del proyecto (Carpeta Google Drive):** 
https://drive.google.com/drive/folders/1XaGwKaUQraLO8E9ryJK_40Y7IYYEFXcd?usp=sharing
- **Video de presentación EFT (Enlace directo MP4):** 
https://drive.google.com/drive/folders/141KmcfB0sJ3c7uvcmk8FVoUT-FUSpOcn?usp=sharing
- **Documentos oficiales anteriores (ERS Anexo 4 y Planilla Anexo 2):** https://docs.google.com/document/d/1gn2ftEl9BwI0thx5feYQeSx5lzhmrtxi4Wu2zjdwkgE/edit?tab=t.0
- **Documento oficial ERS V.5:** https://docs.google.com/document/d/1uGNs1J1Zlzm2nwWm3vUxz1UXhbaM9Dn6aHWHhMNf-84/edit?usp=sharing

## API Backend (Swagger)
- http://98.91.99.212:8080/swagger-ui/index.html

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
| **15/12/2026** | Equipo Completo | Cierre EFT: flujo completo de pedidos, cuenta corriente, cobertura de despacho, reportes, pruebas Vitest y documentación final. |

### Registro de Contingencias
- Integrantes del equipo: Jonathan Ulloa, Sebastián Maquera y Camilo Alarcón.
- Conflictos de merge resueltos exitosamente en App.jsx y TarjetaProducto.jsx.

## Repositorios

- Frontend: https://github.com/SebastianMaquera/Ferreteria-Los-Maestros.git
- Backend: https://github.com/SebastianMaquera/Ferreteria-Los-Maestros-BACKEND.git