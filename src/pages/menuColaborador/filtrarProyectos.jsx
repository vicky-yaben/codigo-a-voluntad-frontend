import React from 'react';
import { Link, useNavigate } from 'react-router';
import './filtrarProyectos.css';

const FiltrosBusqueda = () => {
  const navigate = useNavigate();

  const user = {
    initials: 'AM',
    unreadNotifications: 3,
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/proyectos');
  };

  return (
    <div className="dashboard-layout">
      <div className="filtrar-page-container">
        {/* Barra superior */}
        <header className="top-bar">
          <nav aria-label="Migas de pan" className="breadcrumbs">
            <ol>
              <li><Link to="/inicioColaborador">Inicio</Link></li>
              <li><Link to="/proyectos">Explorar proyectos</Link></li>
              <li aria-current="page">Filtros</li>
            </ol>
          </nav>

          <div className="top-bar-actions">
            <Link
              to="/notificaciones"
              className="btn-notification"
              aria-label={
                user.unreadNotifications > 0
                  ? `Notificaciones, ${user.unreadNotifications} nuevas`
                  : 'Notificaciones, sin notificaciones nuevas'
              }
            >
              <span className="icon bell-icon" aria-hidden="true"></span>
              {user.unreadNotifications > 0 && (
                <span className="badge-count" aria-hidden="true">
                  {user.unreadNotifications}
                </span>
              )}
            </Link>
            <button type="button" className="btn-profile" aria-label="Menú de usuario">
              <div className="avatar">{user.initials}</div>
            </button>
          </div>
        </header>

        {/* Contenido de la vista */}
        <main className="main-content">
          <header className="page-header">
            <h1>Afiná tu búsqueda</h1>
            <p>Elegí qué oportunidades querés ver.</p>
          </header>

          {/* Formulario de Filtros Avanzados */}
          <section className="filters-section" aria-labelledby="filters-heading">
            <h2 id="filters-heading" className="sr-only">
              Formulario de filtros de proyectos
            </h2>

            <div className="card filters-card">
              <form action="/proyectos" method="GET" onSubmit={handleSubmit}>
                <div className="filters-form-grid">
                  <div className="form-group">
                    <label htmlFor="habilidades">Habilidades</label>
                    <input
                      type="text"
                      id="habilidades"
                      name="habilidades"
                      defaultValue="React · Node.js"
                      placeholder="Ej. React, Node.js, Diseño UX"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="estado">Estado</label>
                    <div className="custom-select-wrapper">
                      <select id="estado" name="estado" defaultValue="todos">
                        <option value="todos">Abierto / Finalizado</option>
                        <option value="abierto">Abierto</option>
                        <option value="finalizado">Finalizado</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="modalidad">Modalidad</label>
                    <div className="custom-select-wrapper">
                      <select id="modalidad" name="modalidad" defaultValue="todas">
                        <option value="todas">Gratuito / Pago / Contratación</option>
                        <option value="gratuito">Gratuito</option>
                        <option value="pago">Pago</option>
                        <option value="contratacion">Contratación</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="compromiso">Compromiso</label>
                    <div className="custom-select-wrapper">
                      <select id="compromiso" name="compromiso" defaultValue="todos">
                        <option value="todos">Total / Semanal / Mensual</option>
                        <option value="total">Total</option>
                        <option value="semanal">Semanal</option>
                        <option value="mensual">Mensual</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Checkbox de compatibilidad */}
                <div className="form-group checkbox-group">
                  <label htmlFor="solo-compatibles" className="checkbox-label">
                    <input
                      type="checkbox"
                      id="solo-compatibles"
                      name="solo-compatibles"
                      className="sr-only custom-checkbox-input"
                    />
                    <span className="custom-checkbox-visual" aria-hidden="true"></span>
                    <span>Solo proyectos compatibles con mis habilidades</span>
                  </label>
                </div>

                {/* Acciones del formulario */}
                <div className="form-actions filters-actions">
                  <button type="submit" className="btn-submit btn-full-width">
                    Aplicar filtros · 12 resultados
                  </button>
                  <button type="reset" className="btn-clear-filters">
                    Limpiar todos los filtros
                  </button>
                </div>
              </form>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default FiltrosBusqueda;
