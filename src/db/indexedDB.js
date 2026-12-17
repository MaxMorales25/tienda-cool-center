import { openDB } from 'idb';
import { encriptarPassword } from '../utils/crypto';

const DB_NAME = 'CoolCenterDB';
const DB_VERSION = 1;

/*
  Inicializa la base de datos IndexedDB con los almacenes:
  - usuarios: registro y autenticación con contraseña encriptada (SHA-256)
  - productos: caché local del catálogo de Cool Center
  - carrito: persistencia de artículos añadidos por el cliente
  - contactos: historial de solicitudes enviadas desde el formulario de Contacto
 */
export const initDB = async () => {
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      if (!db.objectStoreNames.contains('usuarios')) {
        const usuariosStore = db.createObjectStore('usuarios', {
          keyPath: 'id',
          autoIncrement: true,
        });
        usuariosStore.createIndex('email', 'email', { unique: true });
      }

      if (!db.objectStoreNames.contains('productos')) {
        const productosStore = db.createObjectStore('productos', {
          keyPath: 'id',
        });
        productosStore.createIndex('categoria', 'categoria', { unique: false });
        productosStore.createIndex('sku', 'sku', { unique: true });
      }

      if (!db.objectStoreNames.contains('carrito')) {
        db.createObjectStore('carrito', {
          keyPath: 'id',
        });
      }

      if (!db.objectStoreNames.contains('contactos')) {
        db.createObjectStore('contactos', {
          keyPath: 'id',
          autoIncrement: true,
        });
      }
    },
  });
};

/* ================= USUARIOS (REGISTRO Y LOGIN) ================= */

export async function registrarUsuarioDB({ nombre, email, password }) {
  const db = await initDB();
  const emailNormalizado = email.trim().toLowerCase();

  const existente = await db.getFromIndex('usuarios', 'email', emailNormalizado);
  if (existente) {
    throw new Error('Ya existe una cuenta registrada con ese correo electrónico.');
  }

  const passwordHash = await encriptarPassword(password);
  const nuevoUsuario = {
    nombre: nombre.trim(),
    email: emailNormalizado,
    passwordHash,
    fechaRegistro: new Date().toISOString(),
  };

  const id = await db.add('usuarios', nuevoUsuario);
  return { id, nombre: nuevoUsuario.nombre, email: nuevoUsuario.email };
}

export async function autenticarUsuarioDB({ email, password }) {
  const db = await initDB();
  const emailNormalizado = email.trim().toLowerCase();
  const usuario = await db.getFromIndex('usuarios', 'email', emailNormalizado);

  if (!usuario) {
    return null;
  }

  const passwordHash = await encriptarPassword(password);
  if (usuario.passwordHash !== passwordHash) {
    return null;
  }

  return {
    id: usuario.id,
    nombre: usuario.nombre,
    email: usuario.email,
  };
}

/* ================= PRODUCTOS (CACHÉ EN INDEXEDDB) ================= */

export async function sincronizarProductosDB(listaProductos) {
  const db = await initDB();
  const tx = db.transaction('productos', 'readwrite');
  for (const producto of listaProductos) {
    await tx.store.put(producto);
  }
  await tx.done;
}

/* ================= CARRITO DE COMPRAS ================= */

export async function obtenerCarritoDB() {
  const db = await initDB();
  return db.getAll('carrito');
}

export async function guardarItemCarritoDB(item) {
  const db = await initDB();
  await db.put('carrito', item);
}

export async function eliminarItemCarritoDB(productoId) {
  const db = await initDB();
  await db.delete('carrito', productoId);
}

export async function vaciarCarritoDB() {
  const db = await initDB();
  await db.clear('carrito');
}

/* ================= FORMULARIO DE CONTACTO ================= */

export async function guardarMensajeContactoDB(datos) {
  const db = await initDB();
  const registro = {
    ...datos,
    fechaEnvio: new Date().toISOString(),
  };
  return db.add('contactos', registro);
}
