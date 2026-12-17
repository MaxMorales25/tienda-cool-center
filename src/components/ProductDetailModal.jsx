import { useEffect } from 'react';
import { formatearPrecio } from '../utils/validators';

export default function ProductDetailModal({
  producto,
  onCerrar,
  onAgregarCarrito,
  onContactarProducto,
}) {
  useEffect(() => {
    const manejarEscape = (e) => {
      if (e.key === 'Escape') onCerrar();
    };
    window.addEventListener('keydown', manejarEscape);
    return () => window.removeEventListener('keydown', manejarEscape);
  }, [onCerrar]);

  if (!producto) return null;

  const caracteristicas = Object.entries(producto.caracteristicas || {});

  return (
    <div
      className="cc-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cc-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onCerrar();
      }}
    >
      <div className="cc-modal">
        <button
          type="button"
          className="cc-modal-close"
          onClick={onCerrar}
          aria-label="Cerrar detalles del producto"
        >
          ×
        </button>

        <div className="cc-detail-layout">
          <div>
            <div className="cc-detail-image">
              <img src={producto.imagen} alt={producto.nombre} />
            </div>
            <p
              style={{
                marginTop: '0.85rem',
                fontSize: '0.84rem',
                color: 'var(--cc-text-muted)',
              }}
            >
              SKU: <strong>{producto.sku}</strong> · Disponibles:{' '}
              <strong>{producto.stock} unidades</strong>
            </p>
          </div>

          <div>
            <div className="cc-detail-header">
              <span className="cc-badge">{producto.categoria}</span>
              <h2 id="cc-modal-title" className="cc-detail-title">
                {producto.nombre}
              </h2>
              <p className="cc-detail-price">{formatearPrecio(producto.precio)}</p>
              <p style={{ marginTop: '0.4rem', color: 'var(--cc-text-muted)' }}>
                {producto.descripcionCorta}
              </p>
            </div>

            <h3 style={{ fontSize: '0.95rem', marginBottom: '0.25rem' }}>
              Características del producto ({caracteristicas.length})
            </h3>
            <ul className="cc-specs-list">
              {caracteristicas.map(([clave, valor]) => (
                <li key={clave} className="cc-specs-item">
                  <span className="cc-specs-label">{clave}:</span>
                  <span className="cc-specs-value">{valor}</span>
                </li>
              ))}
            </ul>

            <div className="cc-detail-actions">
              <button
                type="button"
                className="cc-btn cc-btn-primary"
                onClick={() => {
                  onAgregarCarrito(producto);
                  onCerrar();
                }}
              >
                Añadir al carrito
              </button>
              <button
                type="button"
                className="cc-btn cc-btn-accent"
                onClick={() => onContactarProducto(producto)}
              >
                Solicitar información (Contacto)
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
