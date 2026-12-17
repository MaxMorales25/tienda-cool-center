import { useEffect, useState } from 'react';
import { autenticarUsuarioDB } from '../db/indexedDB';
import { showErrorToast, showSuccessToast } from '../utils/toast';
import { validarEmail, validarRequerido } from '../utils/validators';

export default function LoginForm({ emailInicial = '', onLoginExitoso, onIrRegistro }) {
  const [email, setEmail] = useState(emailInicial);
  const [password, setPassword] = useState('');
  const [errores, setErrores] = useState({});
  const [errorCredenciales, setErrorCredenciales] = useState('');
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    if (emailInicial) {
      setEmail(emailInicial);
    }
  }, [emailInicial]);

  const validar = () => {
    const nuevosErrores = {};

    if (!validarRequerido(email)) {
      nuevosErrores.email = 'El correo electrónico es obligatorio.';
    } else if (!validarEmail(email)) {
      nuevosErrores.email = 'Ingresa un correo electrónico con formato válido.';
    }

    if (!validarRequerido(password)) {
      nuevosErrores.password = 'La contraseña es obligatoria.';
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const manejarLogin = async (e) => {
    e.preventDefault();
    setErrorCredenciales('');

    if (!validar()) {
      showErrorToast('Completa correctamente tu correo y contraseña.');
      return;
    }

    setEnviando(true);
    try {
      const usuario = await autenticarUsuarioDB({ email, password });

      if (!usuario) {
        const msg = 'Usuario o contraseña inválidos. Verifica tus datos en IndexedDB o crea una cuenta.';
        setErrorCredenciales(msg);
        showErrorToast('Credenciales inválidas.');
        return;
      }

      showSuccessToast(`Bienvenido a Cool Center, ${usuario.nombre}`);
      onLoginExitoso(usuario);
    } catch {
      const msg = 'No fue posible consultar IndexedDB. Intenta de nuevo.';
      setErrorCredenciales(msg);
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
            <h2>Iniciar sesión</h2>
            <p>Accede con tu cuenta registrada en la base de datos local de Cool Center.</p>
          </div>

          {errorCredenciales && (
            <div className="cc-alert cc-alert-error" role="alert">
              {errorCredenciales}
            </div>
          )}

          <form onSubmit={manejarLogin} noValidate>
            <div className="cc-form-group">
              <label htmlFor="login-email" className="cc-label">
                Correo electrónico *
              </label>
              <input
                id="login-email"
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
              <label htmlFor="login-password" className="cc-label">
                Contraseña *
              </label>
              <input
                id="login-password"
                type="password"
                className={`cc-input ${errores.password ? 'is-invalid' : ''}`}
                placeholder="Ingresa tu contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              {errores.password && <span className="cc-error-msg">{errores.password}</span>}
            </div>

            <button
              type="submit"
              className="cc-btn cc-btn-primary cc-btn-block"
              disabled={enviando}
            >
              {enviando ? 'Verificando...' : 'Entrar a Cool Center'}
            </button>
          </form>

          <div className="cc-form-footer">
            ¿Aún no tienes cuenta?{' '}
            <button type="button" onClick={onIrRegistro}>
              Regístrate aquí
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
