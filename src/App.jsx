import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Inventario from './components/Inventario';
import ProductDetailModal from './components/ProductDetailModal';
import CartDrawer from './components/CartDrawer';
import ContactForm from './components/ContactForm';
import RegisterForm from './components/RegisterForm';
import LoginForm from './components/LoginForm';
import {
  eliminarItemCarritoDB,
  guardarItemCarritoDB,
  obtenerCarritoDB,
  vaciarCarritoDB,
} from './db/indexedDB';
import { showInfoToast, showSuccessToast } from './utils/toast';

const SESSION_KEY = 'cc_usuario_activo';

export default function App() {
  const [vistaActiva, setVistaActiva] = useState('inventario');
  const [usuarioActual, setUsuarioActual] = useState(() => {
    try {
      const guardado = sessionStorage.getItem(SESSION_KEY);
      return guardado ? JSON.parse(guardado) : null;
    } catch {
      return null;
    }
  });
  const [emailRecienRegistrado, setEmailRecienRegistrado] = useState('');
  const [productoDetalle, setProductoDetalle] = useState(null);
  const [productoContacto, setProductoContacto] = useState(null);
  const [carritoAbierto, setCarritoAbierto] = useState(false);
  const [carrito, setCarrito] = useState([]);

  // Recupera el carrito persistido en IndexedDB al iniciar la app
  useEffect(() => {
    obtenerCarritoDB()
      .then((items) => setCarrito(items))
      .catch(() => {});
  }, []);

  const navegarA = (vista) => {
    setVistaActiva(vista);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const irAlCatalogo = () => {
    setVistaActiva('inventario');
    setTimeout(() => {
      const el = document.getElementById('catalogo');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  /* ================= CARRITO (INDEXEDDB) ================= */

  const agregarAlCarrito = async (producto) => {
    const existente = carrito.find((item) => item.id === producto.id);
    const nuevaCantidad = existente ? existente.cantidad + 1 : 1;

    if (nuevaCantidad > producto.stock) {
      showInfoToast(`Solo hay ${producto.stock} unidades disponibles de ${producto.nombre}.`);
      return;
    }

    const itemActualizado = {
      id: producto.id,
      sku: producto.sku,
      nombre: producto.nombre,
      precio: producto.precio,
      stock: producto.stock,
      imagen: producto.imagen,
      cantidad: nuevaCantidad,
    };

    await guardarItemCarritoDB(itemActualizado);
    setCarrito((prev) =>
      existente
        ? prev.map((item) => (item.id === producto.id ? itemActualizado : item))
        : [...prev, itemActualizado]
    );
    showSuccessToast(`"${producto.nombre}" añadido al carrito.`);
  };

  const actualizarCantidadCarrito = async (productoId, nuevaCantidad) => {
    if (nuevaCantidad <= 0) {
      await eliminarDelCarrito(productoId);
      return;
    }

    const objetivo = carrito.find((item) => item.id === productoId);
    if (!objetivo || nuevaCantidad > objetivo.stock) return;

    const itemActualizado = { ...objetivo, cantidad: nuevaCantidad };
    await guardarItemCarritoDB(itemActualizado);
    setCarrito((prev) =>
      prev.map((item) => (item.id === productoId ? itemActualizado : item))
    );
  };

  const eliminarDelCarrito = async (productoId) => {
    await eliminarItemCarritoDB(productoId);
    setCarrito((prev) => prev.filter((item) => item.id !== productoId));
    showInfoToast('Producto cancelado del carrito.');
  };

  const vaciarCarrito = async () => {
    await vaciarCarritoDB();
    setCarrito([]);
    showInfoToast('Se vació el carrito de compras.');
  };

  const finalizarPedido = async () => {
    await vaciarCarritoDB();
    setCarrito([]);
    setCarritoAbierto(false);
    showSuccessToast('Pedido registrado con éxito. ¡Gracias por tu compra en Cool Center!');
  };

  /* ================= CONTACTO DESDE PRODUCTO ================= */

  const contactarPorProducto = (producto) => {
    setProductoDetalle(null);
    setProductoContacto(producto);
    navegarA('contacto');
  };

  /* ================= AUTENTICACIÓN ================= */

  const manejarRegistroExitoso = (emailRegistrado) => {
    setEmailRecienRegistrado(emailRegistrado);
    navegarA('login');
  };

  const manejarLoginExitoso = (usuario) => {
    setUsuarioActual(usuario);
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(usuario));
    navegarA('inventario');
  };

  const cerrarSesion = () => {
    setUsuarioActual(null);
    sessionStorage.removeItem(SESSION_KEY);
    showInfoToast('Sesión cerrada correctamente.');
  };

  const cantidadTotalCarrito = carrito.reduce((acc, item) => acc + item.cantidad, 0);

  return (
    <>
      <Navbar
        vistaActiva={vistaActiva}
        onNavegar={navegarA}
        usuarioActual={usuarioActual}
        onCerrarSesion={cerrarSesion}
        cantidadCarrito={cantidadTotalCarrito}
        onAbrirCarrito={() => setCarritoAbierto(true)}
      />

      <main>
        {vistaActiva === 'inventario' && (
          <>
            <Hero
              onVerInventario={irAlCatalogo}
              onIrContacto={() => navegarA('contacto')}
            />
            <Inventario
              onVerDetalles={setProductoDetalle}
              onAgregarCarrito={agregarAlCarrito}
            />
          </>
        )}

        {vistaActiva === 'contacto' && (
          <ContactForm
            productoContacto={productoContacto}
            usuarioActual={usuarioActual}
            onLimpiarProductoContacto={() => setProductoContacto(null)}
            onVolverInventario={() => navegarA('inventario')}
          />
        )}

        {vistaActiva === 'registro' && (
          <RegisterForm
            onRegistroExitoso={manejarRegistroExitoso}
            onIrLogin={() => navegarA('login')}
          />
        )}

        {vistaActiva === 'login' && (
          <LoginForm
            emailInicial={emailRecienRegistrado}
            onLoginExitoso={manejarLoginExitoso}
            onIrRegistro={() => navegarA('registro')}
          />
        )}
      </main>

      <footer className="cc-footer">
        <div className="cc-container">
          <p>
            <strong>Cool Center</strong> · Belleza, Cuidado Personal y Suplementos
          </p>
          <p style={{ marginTop: '0.3rem', fontSize: '0.82rem' }}>
            Copyright © {new Date().getFullYear()} Cool Center — Todos los derechos reservados ·
            Proyecto Final DWC (UAS FIC)
          </p>
        </div>
      </footer>

      <ProductDetailModal
        producto={productoDetalle}
        onCerrar={() => setProductoDetalle(null)}
        onAgregarCarrito={agregarAlCarrito}
        onContactarProducto={contactarPorProducto}
      />

      <CartDrawer
        abierto={carritoAbierto}
        items={carrito}
        onCerrar={() => setCarritoAbierto(false)}
        onActualizarCantidad={actualizarCantidadCarrito}
        onEliminarItem={eliminarDelCarrito}
        onVaciarCarrito={vaciarCarrito}
        onFinalizarPedido={finalizarPedido}
      />
    </>
  );
}
