import { sincronizarProductosDB } from '../db/indexedDB';

const CATALOGO_URL = '/data/productos.json';

/*
   Obtiene y filtra productos mediante una petición AJAX (fetch) en tiempo real
   sin recargar la página.
 */
export async function buscarProductosAjax({ termino = '', categoria = 'Todas', signal } = {}) {
  const respuesta = await fetch(CATALOGO_URL, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      'X-Requested-With': 'XMLHttpRequest',
    },
    signal,
  });

  if (!respuesta.ok) {
    throw new Error(`Error al cargar el catálogo (HTTP ${respuesta.status})`);
  }

  const productos = await respuesta.json();

  // Respalda el catálogo en IndexedDB de forma asíncrona sin bloquear la vista
  sincronizarProductosDB(productos).catch(() => {});

  const consulta = termino.trim().toLowerCase();

  return productos.filter((producto) => {
    const coincideCategoria = categoria === 'Todas' || producto.categoria === categoria;
    if (!coincideCategoria) return false;

    if (!consulta) return true;

    const textoCaracteristicas = Object.values(producto.caracteristicas || {})
      .join(' ')
      .toLowerCase();

    return (
      producto.nombre.toLowerCase().includes(consulta) ||
      producto.categoria.toLowerCase().includes(consulta) ||
      producto.sku.toLowerCase().includes(consulta) ||
      producto.descripcionCorta.toLowerCase().includes(consulta) ||
      textoCaracteristicas.includes(consulta)
    );
  });
}
