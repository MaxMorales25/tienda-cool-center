import { useEffect, useState } from 'react';
import { buscarProductosAjax } from '../services/productosAjax';
import ProductCard from './ProductCard';

const CATEGORIAS = ['Todas', 'Belleza', 'Cuidado Personal', 'Suplementos'];

export default function Inventario({ onVerDetalles, onAgregarCarrito }) {
  const [termino, setTermino] = useState('');
  const [categoriaActiva, setCategoriaActiva] = useState('Todas');
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    setCargando(true);
    setError('');

    const temporizador = setTimeout(async () => {
      try {
        const resultados = await buscarProductosAjax({
          termino,
          categoria: categoriaActiva,
          signal: controller.signal,
        });
        setProductos(resultados);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError('No se pudo cargar el inventario. Intenta nuevamente.');
        }
      } finally {
        setCargando(false);
      }
    }, 180);

    return () => {
      clearTimeout(temporizador);
      controller.abort();
    };
  }, [termino, categoriaActiva]);

  return (
    <section id="catalogo" className="cc-section">
      <div className="cc-container">
        <h2 className="cc-section-title">Inventario Cool Center</h2>
        <p className="cc-section-subtitle">
          Busca en tiempo real por nombre, categoría, SKU o ingrediente activo sin recargar la página.
        </p>

        <div className="cc-toolbar">
          <div className="cc-search-box">
            <input
              type="search"
              className="cc-search-input"
              placeholder="Buscar producto (ej. Vitamina C, Magnesio, Romero, FPS)..."
              value={termino}
              onChange={(e) => setTermino(e.target.value)}
              aria-label="Buscar productos en tiempo real"
            />
          </div>

          <div className="cc-category-filters" role="group" aria-label="Filtrar por categoría">
            {CATEGORIAS.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`cc-filter-pill ${categoriaActiva === cat ? 'active' : ''}`}
                onClick={() => setCategoriaActiva(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="cc-search-status">
          <span>
            Mostrando <strong>{productos.length}</strong>{' '}
            {productos.length === 1 ? 'producto' : 'productos'}
            {categoriaActiva !== 'Todas' ? ` en ${categoriaActiva}` : ''}
            {termino.trim() ? ` para "${termino.trim()}"` : ''}
          </span>
          <span className="cc-ajax-indicator">
            {cargando ? 'Consultando catálogo vía AJAX...' : 'Búsqueda AJAX en tiempo real activa'}
          </span>
        </div>

        {error && <div className="cc-alert cc-alert-error">{error}</div>}

        {!cargando && !error && productos.length === 0 ? (
          <div className="cc-empty-state">
            <p style={{ fontWeight: 600, marginBottom: '0.5rem' }}>
              No se encontraron productos que coincidan con tu búsqueda.
            </p>
            <p style={{ marginBottom: '1rem' }}>
              Intenta con otro término o restablece los filtros de categoría.
            </p>
            <button
              type="button"
              className="cc-btn cc-btn-outline"
              onClick={() => {
                setTermino('');
                setCategoriaActiva('Todas');
              }}
            >
              Ver todo el inventario
            </button>
          </div>
        ) : (
          <div className="cc-product-grid">
            {productos.map((producto) => (
              <ProductCard
                key={producto.id}
                producto={producto}
                onVerDetalles={onVerDetalles}
                onAgregarCarrito={onAgregarCarrito}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
