# TorqueZone MVP - E-commerce Frontend (Fase 1)

MVP frontend de tienda de repuestos automotrices construido con HTML5 semantico, Bootstrap 5 por CDN y JavaScript vanilla modular.

## Repositorio

- GitHub: [https://github.com/EstebanCML/E-Commerce](https://github.com/EstebanCML/E-Commerce)

## Stack

- HTML5 semantico (`header`, `nav`, `main`, `section`, `article`, `footer`)
- Bootstrap 5.3.8 (CDN CSS/JS + Bootstrap Icons)
- JavaScript ES Modules
- `localStorage` para persistencia del carrito

## Estructura del proyecto

- `index.html`: Home con hero, secciones promocionales y grilla de productos.
- `product.html`: detalle de producto por query param (`?id=...`).
- `cart.html`: carrito simulado con listado, cantidades y subtotal.
- `fragments/navbar.html`: navbar reutilizable.
- `fragments/footer.html`: footer reutilizable.
- `assets/css/theme.css`: estilos globales del proyecto.

### JavaScript modular

- `assets/js/data/products.js`: catalogo de productos y helper `getProductById`.
- `assets/js/storage/storage.js`: lectura/escritura de carrito en `localStorage`.
- `assets/js/cart/cart.js`: logica de carrito (agregar, disminuir, quitar, vaciar, subtotal) + emision de evento `cart:updated`.
- `assets/js/ui/ui.js`: utilidades UI (`formatPrice`, cards, sincronizacion del badge del carrito).
- `assets/js/ui/layout.js`: inyeccion de fragmentos (`navbar`/`footer`) con fallback seguro.
- `assets/js/pages/home.js`: render y eventos de Home.
- `assets/js/pages/product-detail.js`: render y eventos de detalle.
- `assets/js/pages/cart-page.js`: render y eventos del carrito.

## Funcionalidades MVP implementadas

- Navbar global fija con acceso a Home y Carrito.
- Badge global de carrito sincronizado por evento (`cart:updated`).
- Home con cards generadas desde un arreglo de objetos JS.
- Detalle de producto accesible desde Home (`product.html?id=...`).
- Carrito funcional con:
  - agregar desde Home y Detalle,
  - incrementar/disminuir cantidad,
  - quitar items individuales,
  - vaciar carrito,
  - subtotal calculado dinamicamente,
  - persistencia entre recargas.
- Layout reusable con fragmentos para `navbar` y `footer`.
- Responsive mobile-first (incluye soporte para pantallas pequenas y escritorio).

## Ejecutar local

Abrir el proyecto con un servidor estatico (por ejemplo, Live Server) para asegurar la carga correcta de modulos ES y fragmentos HTML.

## Roadmap (fase siguiente)

- Reemplazar `products.js` por datos desde API Python.
- Migrar persistencia de carrito a backend con base de datos SQL.
- Incorporar autenticacion y ordenes reales.
