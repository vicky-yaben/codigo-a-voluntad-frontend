import React from 'react';
import { CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import './Login.css';
import { useNavigate } from 'react-router';

const Login = () => {
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/inicio');
  };

  return (
    <div className="login-page-container">
      {/* Contenido principal de la página de inicio de sesión */}
      <main className="main-content">
        
        {/* Encabezado del flujo */}
        <header className="form-header">
          <h1>Qué bueno verte de nuevo</h1>
          <p>Ingresá para continuar con tus proyectos.</p>
        </header>

        {/* Sección de dos columnas que agrupa el formulario y la tarjeta informativa */}
        <div className="content-grid">
          
          {/* Sección del Formulario de Acceso */}
          <section className="card login-card" aria-labelledby="login-title">
            <h2 id="login-title" className="sr-only">Formulario de Inicio de Sesión</h2>
            
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                
                {/* Campo de usuario o email */}
                <div className="form-group">
                  <label htmlFor="username">
                    Usuario <span className="required" aria-hidden="true">*</span>
                  </label>
                  <input 
                    type="email" 
                    id="username" 
                    name="username" 
                    placeholder="ana@ejemplo.org" 
                    required 
                    autoFocus
                  />
                </div>

                {/* Campo de contraseña */}
                <div className="form-group">
                  <label htmlFor="password">
                    Contraseña <span className="required" aria-hidden="true">*</span>
                  </label>
                  <input 
                    type="password" 
                    id="password" 
                    name="password" 
                    placeholder="••••••••" 
                    required 
                  />
                </div>

              </div>

              {/* Botón de envío */}
              <button type="submit" className="btn-submit">Ingresar</button>
            </form>

            <footer className="card-footer">
              <p>
                ¿Todavía no tenés cuenta? <a href="/registro" className="link-primary">Crear cuenta</a>
              </p>
            </footer>
          </section>

          {/* Sección informativa o "Guía rápida" */}
          <aside className="card info-card" aria-labelledby="info-title">
            {/* <span className="badge" aria-hidden="true">GUÍA RÁPIDA</span> */}
            <h2 id="info-title">Tu próximo paso</h2>
            {/* <p>Juntas, las ideas encuentran a quienes pueden hacerlas realidad.</p> */}

            <ul className="info-list">
              <li>
                <span className="info-list__icon" aria-hidden="true">
                  <CheckCircle2 size={18} strokeWidth={2} />
                </span>
                <span>Retomá tus proyectos activos y revisá el estado de tus postulaciones.</span>
              </li>
              <li>
                <span className="info-list__icon" aria-hidden="true">
                  <Sparkles size={18} strokeWidth={2} />
                </span>
                <span>Descubrí nuevas iniciativas sociales que buscan sumar tu perfil.</span>
              </li>
              <li>
                <span className="info-list__icon" aria-hidden="true">
                  <ShieldCheck size={18} strokeWidth={2} />
                </span>
                <span>Ingresá con el usuario que registraste al crear tu cuenta.</span>
              </li>
            </ul>
            
            <footer className="info-footer">
              <p className="legend" aria-hidden="true">Los campos con * son obligatorios.</p>
            </footer>
          </aside>

        </div>
      </main>
    </div>
  );
};

export default Login;
