import React, { useState } from 'react';
import { Link } from 'react-router';
import { Mail, CheckCircle2 } from 'lucide-react';
import './notificaciones.css';

const Notificaciones = () => {
  const [notifications, setNotifications] = useState([
    {
      id: 'invitacion-red-alimentos',
      title: 'Te invitaron a Red de alimentos',
      body: 'Desarrollo frontend · Red Solidaria',
      time: 'Hoy 10:42',
      unread: true,
      type: 'invite',
    },
    {
      id: 'postulacion-aceptada',
      title: 'Tu postulación fue aceptada',
      body: 'Tu comunidad sigue avanzando.',
      time: 'Ayer',
      unread: false,
      type: 'success',
    },
    {
      id: 'logro-biblioteca',
      title: 'Nuevo logro en Biblioteca abierta',
      body: 'Tu comunidad sigue avanzando.',
      time: 'Ayer',
      unread: false,
      type: 'success',
    },
  ]);

  const unreadCount = notifications.filter((n) => n.unread).length;

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, unread: false } : item))
    );
  };

  return (
    <div className="dashboard-layout">
      <div className="notificaciones-page-container">
        {/* Barra superior */}
        <header className="top-bar">
          <nav aria-label="Migas de pan" className="breadcrumbs">
            <ol>
              <li><Link to="/inicioColaborador">Inicio</Link></li>
              <li aria-current="page">Notificaciones</li>
            </ol>
          </nav>

          <div className="top-bar-actions">
            <button
              type="button"
              className="btn-notification active-notification"
              aria-label={
                unreadCount > 0
                  ? `Notificaciones, ${unreadCount} sin leer`
                  : 'Notificaciones, sin notificaciones nuevas'
              }
            >
              <span className="icon bell-icon" aria-hidden="true"></span>
              {unreadCount > 0 && (
                <span className="badge-count" aria-hidden="true">
                  {unreadCount}
                </span>
              )}
            </button>
            <button type="button" className="btn-profile" aria-label="Menú de usuario">
              <div className="avatar">AM</div>
            </button>
          </div>
        </header>

        {/* Contenido de la vista */}
        <main className="main-content">
          <header className="page-header">
            <h1>Lo nuevo en tu comunidad</h1>
            <p>Invitaciones y novedades, en un solo lugar.</p>
          </header>

          {/* Listado de Notificaciones */}
          <section className="notifications-list" aria-labelledby="notifications-heading">
            <h2 id="notifications-heading" className="sr-only">
              Listado de notificaciones recientes
            </h2>

            {notifications.map(({ id, title, body, time, unread, type }) => (
              <article
                key={id}
                className={`notification-card ${
                  unread ? 'unread-notification' : 'read-notification'
                }`}
              >
                <header className="notification-header">
                  <span
                    className={`notification-icon ${
                      type === 'invite' ? 'icon-primary' : 'icon-success'
                    }`}
                    aria-hidden="true"
                  >
                    {type === 'invite' ? (
                      <Mail size={18} strokeWidth={2} />
                    ) : (
                      <CheckCircle2 size={18} strokeWidth={2} />
                    )}
                  </span>
                  <h3 className="notification-title">{title}</h3>
                </header>

                <div className="notification-body">
                  <p>{body}</p>
                </div>

                <footer className="notification-footer">
                  <p className="notification-meta">
                    <span className={`status-text ${unread ? 'text-primary' : 'text-muted'}`}>
                      {unread ? 'Sin leer' : 'Leída'}
                    </span>
                    {' · '}
                    <span>{time}</span>
                    {unread && (
                      <>
                        {' · '}
                        <button
                          type="button"
                          className="btn-link-action"
                          onClick={() => markAsRead(id)}
                        >
                          Marcar como leída
                        </button>
                      </>
                    )}
                  </p>
                </footer>
              </article>
            ))}
          </section>
        </main>
      </div>
    </div>
  );
};

export default Notificaciones;
