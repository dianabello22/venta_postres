export default function LoginForm({ username, password, error, onUsernameChange, onPasswordChange, onSubmit }) {
  return (
    <main className="login-shell">
      <div className="login-card">
        <h1>Ingreso administrador</h1>
        <p>Accede con tus credenciales para gestionar la tienda de postres.</p>
        <form className="login-form" onSubmit={onSubmit}>
          <label>
            Usuario
            <input
              type="text"
              value={username}
              onChange={(event) => onUsernameChange(event.target.value)}
              placeholder="admin"
              required
            />
          </label>
          <label>
            Contraseña
            <input
              type="password"
              value={password}
              onChange={(event) => onPasswordChange(event.target.value)}
              placeholder="admin123"
              required
            />
          </label>
          {error && <p className="login-error">{error}</p>}
          <button type="submit" className="button-primary login-button">
            Iniciar sesión
          </button>
        </form>
      </div>
    </main>
  )
}
