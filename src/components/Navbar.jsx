export default function Navbar({
  vistaActiva,
  onNavegar,
  usuarioActual,
  onCerrarSesion,
  cantidadCarrito,
  onAbrirCarrito,
}) {
  return (
    <header className="cc-navbar">
      <div className="cc-container cc-navbar-inner">
        <button
          type="button"
          className="cc-brand"
          style={{ background: 'none', border: 'none', cursor: 'pointer' }}
          onClick={() => onNavegar('inventario')}
          aria-label="Ir a la página principal de Cool Center"
        >
          Cool<span>Center</span>
        </button>

        <nav aria-label="Navegación principal">
          <ul className="cc-nav-links">
            <li>
              <button
                type="button"
                className={`cc-nav-link ${vistaActiva === 'inventario' ? 'active' : ''}`}
                onClick={() => onNavegar('inventario')}
              >
                Ver inventario
              </button>
            </li>
            <li>
              <button
                type="button"
                className={`cc-nav-link ${vistaActiva === 'contacto' ? 'active' : ''}`}
                onClick={() => onNavegar('contacto')}
              >
                Contacto
              </button>
            </li>
          </ul>
        </nav>

        <div className="cc-nav-actions">
          {usuarioActual ? (
            <>
              <span className="cc-user-chip" title={usuarioActual.email}>
                Hola, {usuarioActual.nombre.split(' ')[0]}
              </span>
              <button
                type="button"
                className="cc-btn cc-btn-outline"
                onClick={onCerrarSesion}
              >
                Salir
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className={`cc-btn ${vistaActiva === 'login' ? 'cc-btn-primary' : 'cc-btn-outline'}`}
                onClick={() => onNavegar('login')}
              >
                Iniciar sesión
              </button>
              <button
                type="button"
                className={`cc-btn ${vistaActiva === 'registro' ? 'cc-btn-accent' : 'cc-btn-primary'}`}
                onClick={() => onNavegar('registro')}
              >
                Registrarse
              </button>
            </>
          )}

          <button
            type="button"
            className="cc-cart-trigger"
            onClick={onAbrirCarrito}
            aria-label={`Abrir carrito con ${cantidadCarrito} artículos`}
          >
            <span>Carrito</span>
            <span className="cc-cart-count">{cantidadCarrito}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
