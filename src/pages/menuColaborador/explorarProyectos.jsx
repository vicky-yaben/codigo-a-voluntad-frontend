import React from 'react';
import { Link } from 'react-router';
import { Search, SlidersHorizontal } from 'lucide-react';
import './explorarProyectos.css';

const ExplorarProyectos = () => {
  const user = {
    initials: 'AM',
    unreadNotifications: 3,
  };

  const activeFilters = [
    { id: 'abierto', label: 'Abierto' },
    { id: 'gratuito', label: 'Gratuito' },
  ];

  const projects = [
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
    {
      id: 'biblioteca-abierta',
      title: 'Biblioteca abierta',
      org: 'Fundación Leer · Buenos Aires',
      status: 'Abierto',
      tags: ['React', 'Node.js'],
      details: '6 h / semana · Gratuito',
      href: '/proyecto/biblioteca-abierta',
    },
    {
      id: 'red-oficios',
      title: 'Red de oficios',
      org: 'ONG Puentes · Buenos Aires',
      status: 'Abierto',
      tags: ['React', 'Node.js'],
      details: '6 h / semana · Gratuito',
      href: '/proyecto/red-oficios',
    },
  ];

  return (
    <div className="dashboard-layout">
      <div className="explorar-page-container">
        {/* Barra superior */}
        <header className="top-bar">
          <nav aria-label="Migas de pan" className="breadcrumbs">
            <ol>
              <li><Link to="/inicioColaborador">Inicio</Link></li>
              <li aria-current="page">Explorar proyectos</li>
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
            <h1>Encontrá tu próximo proyecto</h1>
            <p>Pequeñas contribuciones. Grandes cambios.</p>
          </header>

          {/* Formulario de Búsqueda y Filtros */}
          <section className="search-and-filters" aria-labelledby="search-heading">
            <h2 id="search-heading" className="sr-only">Búsqueda y filtros de proyectos</h2>

            <form className="search-bar-wrapper" role="search" onSubmit={(e) => e.preventDefault()}>
              <label htmlFor="search-projects" className="sr-only">
                Buscar proyectos, causas o colectivos
              </label>
              <span className="search-input-icon" aria-hidden="true">
                <Search size={18} strokeWidth={2} />
              </span>
              <input
                type="search"
                id="search-projects"
                className="search-input"
                placeholder="Buscar proyectos, causas o colectivos"
              />
            </form>

            <div className="filters-container">
              <div className="active-filters">
                {activeFilters.map(({ id, label }) => (
                  <button
                    key={id}
                    type="button"
                    className="filter-chip"
                    aria-label={`Quitar filtro: ${label}`}
                  >
                    {label} <span aria-hidden="true">×</span>
                  </button>
                ))}
                <button
                  type="button"
                  className="filter-chip dropdown-chip"
                  aria-haspopup="listbox"
                  aria-expanded="false"
                >
                  Habilidades <span aria-hidden="true">▾</span>
                </button>
              </div>

              <Link to="/filtrar-proyectos" className="btn-all-filters">
                <SlidersHorizontal size={16} aria-hidden="true" />
                Todos los filtros
              </Link>
            </div>

            <p className="results-count" aria-live="polite">
              {projects.length} proyectos mostrados · Más recientes
            </p>
          </section>

          {/* Listado de proyectos */}
          <section className="projects-section" aria-labelledby="results-heading">
            <h2 id="results-heading" className="sr-only">Resultados de búsqueda</h2>

            <div className="projects-grid">
              {projects.map(({ id, title, org, status, tags, details, href }) => (
                <article className="project-card" key={id}>
                  <header className="project-card-header">
                    <div className="project-icon" aria-hidden="true"></div>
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
                    <a
                      href={href}
                      className="btn-arrow"
                      aria-label={`Ver detalles de ${title}`}
                    >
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

export default ExplorarProyectos;
