import PageToolbar from '../../components/navigation/PageToolbar';
import Button from '../../components/ui/Button';
import SearchBar from '../../components/ui/SearchBar';
import { Link } from 'react-router';
import { SlidersHorizontal } from 'lucide-react';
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
      <div className="app-page explorar-page-container">

        <PageToolbar
          initials={user.initials}
          notificationCount={user.unreadNotifications}
          notificationsTo="/notificaciones"
        >
          <li><Link to="/inicio-colaborador">Inicio</Link></li>
          <li aria-current="page">Explorar proyectos</li>
        </PageToolbar>

        <main className="main-content">
          <header className="page-header">
            <h1>Encontrá tu próximo proyecto</h1>
            <p>Pequeñas contribuciones. Grandes cambios.</p>
          </header>

          <section className="search-and-filters" aria-labelledby="search-heading">
            <h2 id="search-heading" className="sr-only">Búsqueda y filtros de proyectos</h2>

            <form className="search-bar-wrapper" role="search" onSubmit={(e) => e.preventDefault()}>
              <SearchBar
                id="search-projects"
                label="Buscar proyectos, causas o colectivos"
                placeholder="Buscar proyectos, causas o colectivos"
              />
            </form>

            <div className="filters-container">
              <div className="active-filters">
                {activeFilters.map(({ id, label }) => (
                  <Button
                    variant="secondary"
                    key={id}
                    type="button"
                    className="filter-chip"
                    aria-label={`Quitar filtro: ${label}`}
                  >
                    {label} <span aria-hidden="true">×</span>
                  </Button>
                ))}
                <Button
                  variant="secondary"
                  type="button"
                  className="filter-chip dropdown-chip"
                  aria-haspopup="listbox"
                  aria-expanded="false"
                >
                  Habilidades <span aria-hidden="true">▾</span>
                </Button>
              </div>

              <Button variant="secondary" to="/filtrar-proyectos" className="btn-all-filters">
                <SlidersHorizontal size={16} aria-hidden="true" />
                Todos los filtros
              </Button>
            </div>

            <p className="results-count" aria-live="polite">
              {projects.length} proyectos mostrados · Más recientes
            </p>
          </section>

          <section className="projects-section" aria-labelledby="results-heading">
            <h2 id="results-heading" className="sr-only">Resultados de búsqueda</h2>

            <div className="projects-grid">
              {projects.map(({ id, title, org, status, tags, details, href }) => (
                <article className="panel project-card" key={id}>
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
                    <Button
                      variant="icon"
                      to={href}
                      className="btn-arrow"
                      aria-label={`Ver detalles de ${title}`}
                    >
                      →
                    </Button>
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
