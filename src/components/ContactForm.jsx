import { useEffect, useState } from 'react';
import { guardarMensajeContactoDB } from '../db/indexedDB';
import { showErrorToast, showSuccessToast } from '../utils/toast';
import { formatearPrecio, validarEmail, validarRequerido } from '../utils/validators';

function construirMensajeProducto(producto) {
  if (!producto) return '';
  return `Hola equipo de Cool Center, estoy interesado en recibir más información sobre el artículo "${producto.nombre}" (SKU: ${producto.sku}, Categoría: ${producto.categoria}, Precio: ${formatearPrecio(producto.precio)}). ¿Podrían compartir detalles de disponibilidad y envío?`;
}

export default function ContactForm({
  productoContacto,
  usuarioActual,
  onLimpiarProductoContacto,
  onVolverInventario,
}) {
  const [nombre, setNombre] = useState(usuarioActual?.nombre || '');
  const [email, setEmail] = useState(usuarioActual?.email || '');
  const [mensaje, setMensaje] = useState(() => construirMensajeProducto(productoContacto));
  const [errores, setErrores] = useState({});
  const [enviado, setEnviado] = useState(false);

  useEffect(() => {
    if (usuarioActual) {
      setNombre((prev) => prev || usuarioActual.nombre);
      setEmail((prev) => prev || usuarioActual.email);
    }
  }, [usuarioActual]);

  useEffect(() => {
    if (productoContacto) {
      setMensaje(construirMensajeProducto(productoContacto));
      setEnviado(false);
    }
  }, [productoContacto]);

  const validar = () => {
    const nuevosErrores = {};
    if (!validarRequerido(nombre)) {
      nuevosErrores.nombre = 'El nombre completo es obligatorio.';
    }
    if (!validarRequerido(email)) {
      nuevosErrores.email = 'El correo electrónico es obligatorio.';
    } else if (!validarEmail(email)) {
      nuevosErrores.email = 'Ingresa un correo electrónico válido (ejemplo@dominio.com).';
    }
    if (!validarRequerido(mensaje)) {
      nuevosErrores.mensaje = 'El mensaje es obligatorio.';
    }
    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const manejarEnvio = async (e) => {
    e.preventDefault();
    setEnviado(false);

    if (!validar()) {
      showErrorToast('Revisa los campos obligatorios del formulario de contacto.');
      return;
    }

    try {
      await guardarMensajeContactoDB({
        nombre: nombre.trim(),
        email: email.trim().toLowerCase(),
        productoSku: productoContacto?.sku || null,
        productoNombre: productoContacto?.nombre || null,
        mensaje: mensaje.trim(),
      });

      setEnviado(true);
      setErrores({});
      showSuccessToast('Mensaje enviado correctamente. Cool Center te responderá pronto.');
      setMensaje('');
      if (productoContacto && onLimpiarProductoContacto) {
        onLimpiarProductoContacto();
      }
    } catch {
      showErrorToast('Ocurrió un error al registrar tu mensaje. Intenta de nuevo.');
    }
  };

  return (
    <section className="cc-section">
      <div className="cc-container">
        <div className="cc-form-wrapper">
          <div className="cc-form-header">
            <h2>Contacto Cool Center</h2>
            <p>
              ¿Tienes dudas sobre algún producto de nuestro inventario? Escríbenos y te
              enviaremos la información completa.
            </p>
          </div>

          {productoContacto && (
            <div className="cc-selected-product-banner">
              <span>
                Consultando por: <strong>{productoContacto.nombre}</strong> ({productoContacto.sku})
              </span>
              <button
                type="button"
                className="cc-btn cc-btn-outline"
                style={{ padding: '0.25rem 0.6rem', fontSize: '0.78rem' }}
                onClick={() => {
                  onLimpiarProductoContacto();
                  setMensaje('');
                }}
              >
                Quitar
              </button>
            </div>
          )}

          {enviado && (
            <div className="cc-alert cc-alert-success" role="status">
              Tu mensaje se envió correctamente. Gracias por contactar a Cool Center; nuestro
              equipo responderá a tu correo electrónico a la brevedad.
            </div>
          )}

          <form onSubmit={manejarEnvio} noValidate>
            <div className="cc-form-group">
              <label htmlFor="contacto-nombre" className="cc-label">
                Nombre completo *
              </label>
              <input
                id="contacto-nombre"
                type="text"
                className={`cc-input ${errores.nombre ? 'is-invalid' : ''}`}
                placeholder="Ej. María López"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
              />
              {errores.nombre && <span className="cc-error-msg">{errores.nombre}</span>}
            </div>

            <div className="cc-form-group">
              <label htmlFor="contacto-email" className="cc-label">
                Correo electrónico *
              </label>
              <input
                id="contacto-email"
                type="email"
                className={`cc-input ${errores.email ? 'is-invalid' : ''}`}
                placeholder="tu.correo@ejemplo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              {errores.email && <span className="cc-error-msg">{errores.email}</span>}
            </div>

            <div className="cc-form-group">
              <label htmlFor="contacto-mensaje" className="cc-label">
                Mensaje *
              </label>
              <textarea
                id="contacto-mensaje"
                className={`cc-textarea ${errores.mensaje ? 'is-invalid' : ''}`}
                placeholder="Escribe tu consulta o selecciona un producto en el inventario..."
                value={mensaje}
                onChange={(e) => setMensaje(e.target.value)}
                required
              />
              {errores.mensaje && <span className="cc-error-msg">{errores.mensaje}</span>}
            </div>

            <button type="submit" className="cc-btn cc-btn-primary cc-btn-block">
              Enviar mensaje
            </button>
          </form>

          <div className="cc-form-footer">
            <button type="button" onClick={onVolverInventario}>
              ← Volver a Ver inventario
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
