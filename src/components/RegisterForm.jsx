import { useState } from 'react';
import { registrarUsuarioDB } from '../db/indexedDB';
import { showErrorToast, showSuccessToast } from '../utils/toast';
import { validarEmail, validarPassword, validarRequerido } from '../utils/validators';

export default function RegisterForm({ onRegistroExitoso, onIrLogin }) {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errores, setErrores] = useState({});
  const [errorGeneral, setErrorGeneral] = useState('');
  const [enviando, setEnviando] = useState(false);

  const validar = () => {
    const nuevosErrores = {};

    if (!validarRequerido(nombre)) {
      nuevosErrores.nombre = 'El nombre completo es obligatorio.';
    }
    if (!validarRequerido(email)) {
      nuevosErrores.email = 'El correo electrónico es obligatorio.';
    } else if (!validarEmail(email)) {
      nuevosErrores.email = 'Ingresa un correo electrónico válido (tipo email).';
    }
    if (!validarRequerido(password)) {
      nuevosErrores.password = 'La contraseña es obligatoria.';
    } else if (!validarPassword(password)) {
      nuevosErrores.password = 'La contraseña debe tener al menos 6 caracteres.';
    }
    if (!validarRequerido(confirmPassword)) {
      nuevosErrores.confirmPassword = 'Confirma tu contraseña.';
    } else if (password !== confirmPassword) {
      nuevosErrores.confirmPassword = 'Las contraseñas no coinciden.';
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const manejarRegistro = async (e) => {
    e.preventDefault();
    setErrorGeneral('');

    if (!validar()) {
      showErrorToast('Por favor corrige los campos marcados antes de continuar.');
      return;
    }

    setEnviando(true);
    try {
      await registrarUsuarioDB({ nombre, email, password });
      showSuccessToast('Registro exitoso');
      onRegistroExitoso(email.trim().toLowerCase());
    } catch (err) {
      const msg = err.message || 'No se pudo completar el registro.';
      setErrorGeneral(msg);
      showErrorToast(msg);
    } finally {
      setEnviando(false);
    }
  };

  return (
    <section className="cc-section">
      <div className="cc-container">
        <div className="cc-form-wrapper">
          <div className="cc-form-header">
            <h2>Crear cuenta</h2>
            <p>
              Regístrate en Cool Center. Tus datos se guardan localmente en IndexedDB con
              contraseña encriptada (SHA-256).
            </p>
          </div>

          {errorGeneral && (
            <div className="cc-alert cc-alert-error" role="alert">
              {errorGeneral}
            </div>
          )}

          <form onSubmit={manejarRegistro} noValidate>
            <div className="cc-form-group">
              <label htmlFor="reg-nombre" className="cc-label">
                Nombre completo *
              </label>
              <input
                id="reg-nombre"
                type="text"
                className={`cc-input ${errores.nombre ? 'is-invalid' : ''}`}
                placeholder="Ej. Carlos Ramírez"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
              />
              {errores.nombre && <span className="cc-error-msg">{errores.nombre}</span>}
            </div>

            <div className="cc-form-group">
              <label htmlFor="reg-email" className="cc-label">
                Correo electrónico *
              </label>
              <input
                id="reg-email"
                type="email"
                className={`cc-input ${errores.email ? 'is-invalid' : ''}`}
                placeholder="usuario@ejemplo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              {errores.email && <span className="cc-error-msg">{errores.email}</span>}
            </div>

            <div className="cc-form-group">
              <label htmlFor="reg-password" className="cc-label">
                Contraseña *
              </label>
              <input
                id="reg-password"
                type="password"
                className={`cc-input ${errores.password ? 'is-invalid' : ''}`}
                placeholder="Mínimo 6 caracteres"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <span className="cc-password-hint">
                Se almacena encriptada con algoritmo SHA-256 en IndexedDB.
              </span>
              {errores.password && <span className="cc-error-msg">{errores.password}</span>}
            </div>

            <div className="cc-form-group">
              <label htmlFor="reg-confirm" className="cc-label">
                Confirmar contraseña *
              </label>
              <input
                id="reg-confirm"
                type="password"
                className={`cc-input ${errores.confirmPassword ? 'is-invalid' : ''}`}
                placeholder="Repite tu contraseña"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
              {errores.confirmPassword && (
                <span className="cc-error-msg">{errores.confirmPassword}</span>
              )}
            </div>

            <button
              type="submit"
              className="cc-btn cc-btn-primary cc-btn-block"
              disabled={enviando}
            >
              {enviando ? 'Registrando...' : 'Registrarse'}
            </button>
          </form>

          <div className="cc-form-footer">
            ¿Ya tienes una cuenta?{' '}
            <button type="button" onClick={onIrLogin}>
              Inicia sesión aquí
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
