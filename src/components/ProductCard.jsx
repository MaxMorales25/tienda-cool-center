import { formatearPrecio } from '../utils/validators';

export default function ProductCard({ producto, onVerDetalles, onAgregarCarrito }) {
  return (
    <article className="cc-product-card">
      <div className="cc-product-media">
        <img
          src={producto.imagen}
          alt={producto.nombre}
          loading="lazy"
        />
        <span className="cc-badge">{producto.categoria}</span>
      </div>

      <div className="cc-product-body">
        <h3 className="cc-product-name">{producto.nombre}</h3>
        <p className="cc-product-desc">{producto.descripcionCorta}</p>

        <div className="cc-product-meta">
          <span className="cc-product-price">{formatearPrecio(producto.precio)}</span>
          <span className="cc-product-stock">Stock: {producto.stock}</span>
        </div>

        <div className="cc-product-actions">
          <button
            type="button"
            className="cc-btn cc-btn-outline"
            onClick={() => onVerDetalles(producto)}
          >
            Ver detalles
          </button>
          <button
            type="button"
            className="cc-btn cc-btn-primary"
            onClick={() => onAgregarCarrito(producto)}
            disabled={producto.stock <= 0}
          >
            + Carrito
          </button>
        </div>
      </div>
    </article>
  );
}
