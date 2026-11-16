import PageToolbar from '../../components/navigation/PageToolbar';
import Button from '../../components/ui/Button';
import { Link } from 'react-router';
import { Settings } from 'lucide-react';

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

      <div className="app-page inicio-page-container">

        <PageToolbar
          initials={user.initials}
          notificationCount={user.unreadNotifications}
        >
          <li><Link to="/inicio-colaborador">Inicio</Link></li>
          <li aria-current="page">Colaborador</li>
        </PageToolbar>

        <main className="main-content">

          <header className="dashboard-greeting">
            <div className="greeting-text">
              <h1>Hola, {user.name}</h1>
              <p>Hay proyectos que necesitan justo lo que sabés hacer.</p>
            </div>
            <Button variant="icon" type="button" className="btn-settings" aria-label="Ajustes">
              <Settings size={20} strokeWidth={2} aria-hidden="true" />
            </Button>
          </header>

          <section className="hero-banner" aria-labelledby="banner-title">
            <div className="banner-content">
              <h2 id="banner-title">Tu próxima contribución<br/>está más cerca.</h2>
              <p>Explorá proyectos compatibles con vos.</p>
            </div>
          </section>

          <section className="metrics-grid" aria-label="Resumen de tu actividad">
            {metricas.map(({ id, value, label }) => (
              <article className="panel metric-card" key={id}>
                <p className="metric-value">{value}</p>
                <h3 className="metric-label">{label}</h3>
              </article>
            ))}
          </section>

          <section className="recommended-projects" aria-labelledby="recommendend-title">
            <h2 id="recommended-title">Proyectos recomendados </h2>
            <div className="projects-grid">
              {recommendedProjects.map(({ id, title, org, status, tags, details, href }) => (
                <article className="panel project-card" key={id}>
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
                    <Button variant="icon" to={href} className="btn-arrow" aria-label={`Ver detalles de ${title}`}>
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

export default DashboardColaborador;
