export default function Hero({ onVerInventario, onIrContacto }) {
  return (
    <section className="cc-hero">
      <div className="cc-container">
        <div className="cc-hero-content">
          <span className="cc-badge cc-badge-accent">
            Tienda Oficial · Belleza, Cuidado Personal y Suplementos
          </span>
          <h1 className="cc-hero-title">
            Bienestar diario respaldado por ingredientes esenciales
          </h1>
          <p className="cc-hero-text">
            Explora nuestro catálogo organizado de 20 productos seleccionados para el cuidado
            facial, corporal y nutricional. Consulta cada ficha técnica detallada o contáctanos
            directamente para recibir asesoría personalizada.
          </p>
          <div className="cc-hero-actions">
            <button
              type="button"
              className="cc-btn cc-btn-primary"
              onClick={onVerInventario}
            >
              Ver inventario
            </button>
            <button
              type="button"
              className="cc-btn cc-btn-outline"
              onClick={onIrContacto}
            >
              Contacto
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
