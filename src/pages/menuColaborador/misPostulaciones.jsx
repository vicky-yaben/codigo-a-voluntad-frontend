import React, { useState } from 'react';
import { Link } from 'react-router';
import './misPostulaciones.css';

const PostulacionesEnviadas = () => {
  const [selectedStatus, setSelectedStatus] = useState('all');

  const user = {
    initials: 'AM',
    unreadNotifications: 3,
  };

  const applications = [
    {
      id: 'red-alimentos',
      initials: 'RA',
      title: 'Red de alimentos',
      role: 'Desarrollo frontend · React',
      status: 'pending',
      statusLabel: 'Pendiente',
      badgeClass: 'badge-pending',
      href: '/proyecto/red-alimentos',
    },
    {
      id: 'mapa-cuidados',
      initials: 'MC',
      title: 'Mapa de cuidados',
      role: 'Desarrollo frontend · React',
      status: 'accepted',
      statusLabel: 'Aceptada',
      badgeClass: 'badge-accepted',
      href: '/proyecto/mapa-cuidados',
    },
    {
      id: 'biblioteca-abierta',
      initials: 'BA',
      title: 'Biblioteca abierta',
      role: 'Desarrollo frontend · React',
      status: 'rejected',
      statusLabel: 'Rechazada',
      badgeClass: 'badge-rejected',
      href: '/proyecto/biblioteca-abierta',
    },
  ];

  const visibleApplications =
    selectedStatus === 'all'
      ? applications
      : applications.filter((app) => app.status === selectedStatus);

  return (
    <div className="dashboard-layout">
      <div className="postulaciones-page-container">
        {/* Barra superior */}
        <header className="top-bar">
          <nav aria-label="Migas de pan" className="breadcrumbs">
            <ol>
              <li><Link to="/inicioColaborador">Inicio</Link></li>
              <li aria-current="page">Mis postulaciones</li>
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
            <h1>Tus postulaciones</h1>
            <p>Seguí el estado de cada oportunidad.</p>
          </header>

          {/* Filtros de estado de postulaciones */}
          <section className="status-filters" aria-label="Filtrar por estado de postulación">
            <button
              type="button"
              className="filter-pill"
              aria-pressed={selectedStatus === 'all'}
              onClick={() => setSelectedStatus('all')}
            >
              Todas ({applications.length})
            </button>
            <button
              type="button"
              className="filter-pill pill-pending"
              aria-pressed={selectedStatus === 'pending'}
              onClick={() => setSelectedStatus('pending')}
            >
              Pendientes (1)
            </button>
            <button
              type="button"
              className="filter-pill pill-accepted"
              aria-pressed={selectedStatus === 'accepted'}
              onClick={() => setSelectedStatus('accepted')}
            >
              Aceptadas (1)
            </button>
            <button
              type="button"
              className="filter-pill pill-rejected"
              aria-pressed={selectedStatus === 'rejected'}
              onClick={() => setSelectedStatus('rejected')}
            >
              Rechazadas (1)
            </button>
          </section>

          {/* Listado de Postulaciones */}
          <section className="applications-list" aria-labelledby="applications-heading">
            <h2 id="applications-heading" className="sr-only">
              Listado de tus postulaciones
            </h2>

            {visibleApplications.map(
              ({ id, initials, title, role, statusLabel, badgeClass, href }) => (
                <article className="application-card list-view-card" key={id}>
                  <div className="card-left-group">
                    <div className="avatar project-avatar" aria-hidden="true">
                      {initials}
                    </div>
                    <div className="project-info">
                      <h3 className="project-title">{title}</h3>
                      <p className="project-role">{role}</p>
                    </div>
                  </div>
                  <footer className="card-right-actions">
                    <span className={`status-badge ${badgeClass}`}>{statusLabel}</span>
                    <a
                      href={href}
                      className="link-action"
                      aria-label={`Ver proyecto ${title}`}
                    >
                      Ver proyecto ↗
                    </a>
                  </footer>
                </article>
              )
            )}
          </section>
        </main>
      </div>
    </div>
  );
};

export default PostulacionesEnviadas;
