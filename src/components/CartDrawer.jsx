import { formatearPrecio } from '../utils/validators';

export default function CartDrawer({
  abierto,
  items,
  onCerrar,
  onActualizarCantidad,
  onEliminarItem,
  onVaciarCarrito,
  onFinalizarPedido,
}) {
  if (!abierto) return null;

  const totalArticulos = items.reduce((acc, item) => acc + item.cantidad, 0);
  const totalPagar = items.reduce((acc, item) => acc + item.precio * item.cantidad, 0);

  return (
    <>
      <div className="cc-cart-backdrop" onClick={onCerrar} />
      <aside className="cc-cart-drawer" role="dialog" aria-label="Carrito de compras">
        <div className="cc-cart-header">
          <h2>Tu carrito ({totalArticulos})</h2>
          <button
            type="button"
            className="cc-modal-close"
            style={{ position: 'static', margin: 0 }}
            onClick={onCerrar}
            aria-label="Cerrar carrito"
          >
            ×
          </button>
        </div>

        <div className="cc-cart-items">
          {items.length === 0 ? (
            <div className="cc-empty-state">
              <p style={{ fontWeight: 600, marginBottom: '0.4rem' }}>
                Tu carrito está vacío
              </p>
              <p style={{ fontSize: '0.88rem' }}>
                Agrega productos desde el inventario para editarlos o comprarlos aquí.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="cc-cart-item">
                <img
                  src={item.imagen}
                  alt={item.nombre}
                  className="cc-cart-item-img"
                />
                <div>
                  <p className="cc-cart-item-title">{item.nombre}</p>
                  <p className="cc-cart-item-price">
                    {formatearPrecio(item.precio)} c/u · Subtotal:{' '}
                    {formatearPrecio(item.precio * item.cantidad)}
                  </p>

                  <div className="cc-cart-controls">
                    <div className="cc-qty-control" aria-label={`Cantidad de ${item.nombre}`}>
                      <button
                        type="button"
                        className="cc-qty-btn"
                        onClick={() => onActualizarCantidad(item.id, item.cantidad - 1)}
                        aria-label="Disminuir cantidad"
                      >
                        −
                      </button>
                      <span className="cc-qty-value">{item.cantidad}</span>
                      <button
                        type="button"
                        className="cc-qty-btn"
                        onClick={() => onActualizarCantidad(item.id, item.cantidad + 1)}
                        disabled={item.cantidad >= item.stock}
                        aria-label="Aumentar cantidad"
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      className="cc-btn cc-btn-danger"
                      style={{ padding: '0.35rem 0.7rem', fontSize: '0.8rem' }}
                      onClick={() => onEliminarItem(item.id)}
                    >
                      Cancelar
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="cc-cart-footer">
            <div className="cc-cart-total-row">
              <span>Total estimado</span>
              <span style={{ color: 'var(--cc-primary)' }}>{formatearPrecio(totalPagar)}</span>
            </div>

            <button
              type="button"
              className="cc-btn cc-btn-primary cc-btn-block"
              onClick={onFinalizarPedido}
            >
              Confirmar pedido
            </button>

            <button
              type="button"
              className="cc-btn cc-btn-danger cc-btn-block"
              onClick={onVaciarCarrito}
            >
              Vaciar carrito
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
