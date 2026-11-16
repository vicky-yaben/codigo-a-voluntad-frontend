import React from 'react';
import { Settings } from 'lucide-react';
import './InicioColaborador.css';


const DashboardColaborador = () => {
  const user = {
    name: 'Ana',
    initials: 'AM',
    unreadNotifications: 3,
  };

  const metricas = [
    { id: 'activos', value: '02', label: 'Proyectos activos' },
    { id: 'postulaciones', value: '03', label: 'Postulaciones' },
    { id: 'invitaciones', value: '04', label: 'Invitaciones' },
  ]

  const recommendedProjects = [
    {
      id: 'red-alimentos',
      title: 'Red de alimentos',
      org: 'Red Solidaria · Buenos Aires',
      status: 'Abierto',
      tags: ['React', 'Node.js'],
      details: '6 h / semana · Gratuito',
      href: '/proyecto/red-alimentos',
    },
    {
      id: 'mapa-cuidados',
      title: 'Mapa de cuidados',
      org: 'Asamblea del Sur · Buenos Aires',
      status: 'Abierto',
      tags: ['React', 'Node.js'],
      details: '6 h / semana · Gratuito',
      href: '/proyecto/mapa-cuidados',
    },
  ];

  return (
    <div className="dashboard-layout">
      {/* Barra lateral de navegación */}
      {/* <aside className="sidebar" aria-label="Navegación principal de la plataforma">
        <div className="sidebar-header">
          <div className="logo">
            <span className="logo-badge" aria-hidden="true">CV</span>
            <span className="brand-name">Código a Voluntad</span>
          </div>
          <p className="sidebar-subtitle">ESPACIO COLABORADORA</p>
        </div>

        <nav className="sidebar-nav">
          <ul>
            <li>
              <a href="/explorar" aria-current="page" className="nav-item active">
                <span className="icon search-icon" aria-hidden="true"></span>
                Explorar proyectos
              </a>
            </li>
            <li>
              <a href="/colaboradoras" className="nav-item">
                <span className="icon users-icon" aria-hidden="true"></span>
                Colaboradoras
              </a>
            </li>
            <li>
              <a href="/mis-proyectos" className="nav-item">
                <span className="icon grid-icon" aria-hidden="true"></span>
                Mis proyectos
              </a>
            </li>
            <li>
              <a href="/postulaciones" className="nav-item">
                <span className="icon list-icon" aria-hidden="true"></span>
                Postulaciones
              </a>
            </li>
            <li>
              <a href="/mensajes" className="nav-item">
                <span className="icon mail-icon" aria-hidden="true"></span>
                Mensajes
                <span className="badge-count" aria-label="3 mensajes sin leer">3</span>
              </a>
            </li>
            <li>
              <a href="/notificaciones" className="nav-item">
                <span className="icon bell-icon" aria-hidden="true"></span>
                Notificaciones
              </a>
            </li>
          </ul>
        </nav>

        <div className="sidebar-footer">
          <div className="community-banner">
            <p className="banner-title">Hacemos comunidad</p>
            <p className="banner-subtitle">Un proyecto a la vez.</p>
          </div>
          
          <div className="user-profile-widget">
            <div className="avatar" aria-hidden="true">AM</div>
            <div className="user-info">
              <p className="user-name">Ana Martínez</p>
              <a href="/perfil" className="profile-link" aria-label="Ir a mi perfil">Mi perfil ↗</a>
            </div>
          </div>
        </div>
      </aside> */}

      {/* Contenedor principal derecho */}
      <div className="inicio-page-container">
        
        {/* Barra superior */}
        <header className="top-bar">
          <nav aria-label="Migas de pan" className="breadcrumbs">
            <ol>
              <li><a href="/Inicio">Inicio</a></li>
              <li aria-current="page">Colaborador</li>
            </ol>
          </nav>
          
          <div className="top-bar-actions">
            <button className="btn-notification" aria-label={
              user.unreadNotifications > 0
                ? `Notificaciones, ${user.unreadNotifications} nuevas`
                : 'Notificaciones, sin notificaciones nuevas'
              }>
              <span className="icon bell-icon" aria-hidden="true"></span>
                {user.unreadNotifications > 0 && (
                  <span className="badge-count" aria-hidden="true">
                    {user.unreadNotifications}
                  </span>)}
            </button>
            <button className="btn-profile" aria-label="Menú de usuario">
              <div className="avatar">{user.initials}</div>
            </button>
          </div>
        </header>

        {/* Contenido de la vista */}
        <main className="main-content">
          
          <header className="dashboard-greeting">
            <div className="greeting-text">
              <h1>Hola, {user.name}</h1>
              <p>Hay proyectos que necesitan justo lo que sabés hacer.</p>
            </div>
            <button type="button" className="btn-settings" aria-label="Ajustes">
              <Settings size={20} strokeWidth={2} aria-hidden="true" />
            </button>
          </header>

          {/* Banner de llamada a la acción */}
          <section className="hero-banner" aria-labelledby="banner-title">
            <div className="banner-content">
              <h2 id="banner-title">Tu próxima contribución<br/>está más cerca.</h2>
              <p>Explorá proyectos compatibles con vos.</p>
            </div>
          </section>

          {/* Métricas de la colaboradora (3 cards al mismo nivel horizontal) */}
          <section className="metrics-grid" aria-label="Resumen de tu actividad">
            {metricas.map(({ id, value, label }) => (
              <article className="metric-card" key={id}>
                <p className="metric-value">{value}</p>
                <h3 className="metric-label">{label}</h3>
              </article>
            ))}
          </section>

          {/* Cards de proyectos abajo de las métricas */}
          <section className="recommended-projects" aria-labelledby="recommendend-title">
            <h2 id="recommended-title">Proyectos recomendados </h2>
            <div className="projects-grid">
              {recommendedProjects.map(({ id, title, org, status, tags, details, href }) => (
                <article className="project-card" key={id}>
                  <header className="project-card-header">
                    <div className="project-icon" aria-hidden="true" />
                    <span className="status-badge status-open">{status}</span>
                  </header>

                  <div className="project-card-body">
                    <h3 className="project-title">{title}</h3>
                    <p className="project-org">{org}</p>

                    <ul className="project-tags" aria-label="Tecnologías requeridas">
                      {tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </div>

                  <footer className="project-card-footer">
                    <p className="project-details">{details}</p>
                    <a href={href} className="btn-arrow" aria-label={`Ver detalles de ${title}`}>
                      →
                    </a>
                  </footer>
                </article>
              ))}
            </div>
          </section>

        </main>
      </div>
    </div>
  );
};

export default DashboardColaborador;