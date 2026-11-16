import { Link } from 'react-router';
import { Settings } from 'lucide-react';
import './InicioColectivo.css';

const DashboardOrganizacion = () => {
  const organization = {
    name: 'Red Solidaria',
    initials: 'RS',
    unreadNotifications: 3,
  };

  const metricas = [
    { id: 'proyectos', value: '04', label: 'Proyectos' },
    { id: 'postulaciones', value: '08', label: 'Postulaciones' },
    { id: 'colaboradoras', value: '12', label: 'Colaboradoras' },
  ];

  const activeProjects = [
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
      {/* Contenedor principal de la página de Colectivo / Organización */}
      <div className="inicio-colectivo-container">
        
        {/* Barra superior */}
        <header className="top-bar">
          <nav aria-label="Migas de pan" className="breadcrumbs">
            <ol>
              <li><Link to="/inicio-colectivo">Inicio</Link></li>
              <li aria-current="page">Organización</li>
            </ol>
          </nav>
          
          <div className="top-bar-actions">
            <button
              className="btn-notification"
              aria-label={
                organization.unreadNotifications > 0
                  ? `Notificaciones, ${organization.unreadNotifications} nuevas`
                  : 'Notificaciones, sin notificaciones nuevas'
              }
            >
              <span className="icon bell-icon" aria-hidden="true"></span>
              {organization.unreadNotifications > 0 && (
                <span className="badge-count" aria-hidden="true">
                  {organization.unreadNotifications}
                </span>
              )}
            </button>
            <button className="btn-profile" aria-label="Menú de organización">
              <div className="avatar">{organization.initials}</div>
            </button>
          </div>
        </header>

        {/* Contenido de la vista */}
        <main className="main-content">
          
          <header className="dashboard-greeting">
            <div className="greeting-text">
              <h1>Hola, {organization.name}</h1>
              <p>Todo lo que está pasando en tu comunidad.</p>
            </div>
            <button type="button" className="btn-settings" aria-label="Ajustes">
              <Settings size={20} strokeWidth={2} aria-hidden="true" />
            </button>
          </header>

          {/* Banner de llamada a la acción adaptado para organización */}
          <section className="hero-banner organization-banner" aria-labelledby="banner-title">
            <div className="banner-content">
              <h2 id="banner-title">Las buenas ideas<br/>crecen en equipo.</h2>
              <p>Revisá postulaciones y acompañá a tu equipo.</p>
            </div>
          </section>

          {/* Métricas de la organización (3 cards al mismo nivel horizontal) */}
          <section className="metrics-grid" aria-label="Resumen de tu actividad">
            {metricas.map(({ id, value, label }) => (
              <article className="metric-card" key={id}>
                <p className="metric-value">{value}</p>
                <h3 className="metric-label">{label}</h3>
              </article>
            ))}
          </section>

          {/* Listado de proyectos en marcha */}
          <section className="recommended-projects" aria-labelledby="projects-title">
            <h2 id="projects-title">Proyectos en marcha</h2>
            
            <div className="projects-grid">
              {activeProjects.map(({ id, title, org, status, tags, details, href }) => (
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
                    <Link to={href} className="btn-arrow" aria-label={`Ver detalles de ${title}`}>
                      →
                    </Link>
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

export default DashboardOrganizacion;
