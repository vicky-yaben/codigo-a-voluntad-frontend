import { Link } from 'react-router';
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
      {/* Contenedor principal derecho */}
      <div className="inicio-page-container">
        
        {/* Barra superior */}
        <header className="top-bar">
          <nav aria-label="Migas de pan" className="breadcrumbs">
            <ol>
              <li><Link to="/inicio-colaborador">Inicio</Link></li>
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

export default DashboardColaborador;