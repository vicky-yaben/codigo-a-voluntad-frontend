import { Link } from 'react-router';
import PageToolbar from '../../components/navigation/PageToolbar';
import Button from '../../components/ui/Button';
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
  ];

  const activeProjects = [
    {
      id: 'red-alimentos',
      title: 'Red de alimentos',
      org: 'Red Solidaria · Buenos Aires',
      status: 'En curso',
      tags: ['React', 'Node.js'],
      details: 'Tu rol: Desarrollo frontend · 6 h / semana',
      href: '/proyectos/red-alimentos',
    },
    {
      id: 'mapa-cuidados',
      title: 'Mapa de cuidados',
      org: 'Asamblea del Sur · Buenos Aires',
      status: 'En curso',
      tags: ['React', 'Accesibilidad'],
      details: 'Tu rol: Desarrollo frontend · 6 h / semana',
      href: '/proyectos/mapa-cuidados',
    },
  ];

  return (
    <div className="dashboard-layout">
      <div className="app-page inicio-page-container">
        <PageToolbar
          initials={user.initials}
          notificationCount={user.unreadNotifications}
          notificationsTo="/notificaciones"
        >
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

          <section className="recommended-projects" aria-labelledby="active-projects-title">
            <h2 id="active-projects-title">Proyectos activos</h2>
            <div className="projects-grid">
              {activeProjects.slice(0, 2).map(({ id, title, org, status, tags, details, href }) => (
                <article className="panel project-card clickable-card" key={id}>
                  <div className="project-card-header">
                    <div className="project-icon" aria-hidden="true" />
                    <span className="status-badge status-open">{status}</span>
                  </div>

                  <div className="project-card-body">
                    <h3 className="project-title">
                      <Link to={href} className="card-main-link">
                        {title}
                      </Link>
                    </h3>
                    <p className="project-org">{org}</p>

                    <ul className="project-tags">
                      {tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="project-card-footer">
                    <p className="project-details">{details}</p>
                  </div>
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
