# Cool Center — Tienda en Línea (Proyecto Final DWC)

Aplicación web de comercio electrónico desarrollada en React JS y Vite para la empresa Cool Center, La cual ofrece productos relacionados con belleza, cuidado personal y suplementos.

Características principales

1. Página principal y navegación: Acceso directo a Ver inventario, Contacto, Iniciar sesión, Registrarse y Carrito.
2. Catálogo JSON (20 productos) y detalles (10 características c/u): Organizados en 3 categorías con ficha detallada en modal y enlace directo al formulario de Contacto, el cual rellena automáticamente el mensaje según el producto seleccionado y muestra validación de envío exitoso.
3. Búsqueda en tiempo real con AJAX: Peticiones asíncronas mediante `fetch('/data/productos.json')` con filtrado instantáneo por nombre, categoría, SKU o ingrediente sin recargar la página.
4. Registro y Login con IndexedDB (`idb`) + Toastify:
   - Todos los campos obligatorios y validación de correo tipo `email`.
   - Encriptación de contraseña con SHA-256 (`Web Crypto API`) antes de guardarla en IndexedDB.
   - Pop-up "Registro exitoso" con la librería Toastify (`toastify-js`) y redirección automática al Login.
   - Validación de credenciales contra IndexedDB con mensajes de error en caso de datos inválidos y redirección a la Página Principal tras iniciar sesión.
5. Carrito de compras interactivo: Permite añadir productos, editar cantidades (`+` / `−` respetando stock), cancelar artículos individuales o vaciar el carrito, persistiendo los cambios en IndexedDB.

---

## Instalación y ejecución local

> Requisitos: Tener instalado [Node.js](https://nodejs.org/) (v18 o superior).

```bash
# 1. Entrar a la carpeta del proyecto
cd tienda-cool-center

# 2. Instalar dependencias (React, Vite, idb y toastify-js)
npm install

# 3. Iniciar el servidor de desarrollo
npm run dev
```

Abre en tu navegador la URL que indique la terminal (por ejemplo `http://localhost:5173`).

Para generar la compilación de producción:
```bash
npm run build
```

---

##Estructura del proyecto

```text
tienda-cool-center/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   ├── favicon.svg
│   ├── data/
│   │   └── productos.json          # 20 productos con 10 características c/u
│   └── img/productos/*.svg         # 20 ilustraciones botánicas (100% offline)
└── src/
    ├── main.jsx                    # Punto de entrada (CSS + Toastify + App)
    ├── App.jsx                     # Estado global, vistas y persistencia del carrito
    ├── components/
    │   ├── Navbar.jsx
    │   ├── Hero.jsx
    │   ├── Inventario.jsx
    │   ├── ProductCard.jsx
    │   ├── ProductDetailModal.jsx
    │   ├── CartDrawer.jsx
    │   ├── ContactForm.jsx
    │   ├── RegisterForm.jsx
    │   └── LoginForm.jsx
    ├── db/
    │   └── indexedDB.js            # Base de datos CoolCenterDB (usuarios, productos, carrito, contactos)
    ├── services/
    │   └── productosAjax.js        # Consulta y filtrado en tiempo real con fetch()
    ├── styles/
    │   ├── main.css
    │   ├── variables.css
    │   ├── global.css
    │   ├── layout.css
    │   ├── catalogo.css
    │   └── carrito-formularios.css
    └── utils/
        ├── crypto.js               # Hash SHA-256 para contraseñas
        ├── toast.js                # Notificaciones con Toastify
        └── validators.js           # Validación de formularios y formato de moneda
```
