import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { useSession } from '../../context/SessionContext';
import PageToolbar from '../../components/navigation/PageToolbar';
import Button from '../../components/ui/Button';
import './detalleProyecto.css';

const initialProjects = [
  {
    id: 'red-alimentos',
    title: 'Red de alimentos',
    org: 'Red Solidaria · Buenos Aires',
    description:
      'Una plataforma para coordinar donaciones de alimentos entre comedores comunitarios, comercios locales y voluntariado logístico en tiempo real.',
    status: 'Abierto',
    modality: 'Gratuito',
    tags: ['React', 'Node.js'],
    details: '6 h / semana · Gratuito',
    href: '/proyectos/red-alimentos',
  },
  {
    id: 'mapa-cuidados',
    title: 'Mapa de cuidados',
    org: 'Asamblea del Sur · Buenos Aires',
    description:
      'Mapa colaborativo y accesible que georreferencia espacios comunitarios de cuidado infantil, apoyo escolar y acompañamiento a personas mayores.',
    status: 'Abierto',
    modality: 'Gratuito',
    tags: ['React', 'Accesibilidad'],
    details: '6 h / semana · Gratuito',
    href: '/proyectos/mapa-cuidados',
  },
  {
    id: 'biblioteca-abierta',
    title: 'Biblioteca abierta',
    org: 'Fundación Leer · Buenos Aires',
    description:
      'Catálogo digital abierto para gestionar préstamos de libros, talleres de lectura y material pedagógico en bibliotecas populares.',
    status: 'Abierto',
    modality: 'Pago',
    tags: ['Node.js', 'Diseño UX'],
    details: '8 h / semana · Pago',
    href: '/proyectos/biblioteca-abierta',
  },
  {
    id: 'red-oficios',
    title: 'Red de oficios',
    org: 'ONG Puentes · Buenos Aires',
    description:
      'Directorio comunitario para conectar personas graduadas de talleres de oficios con vecinas y vecinos que buscan servicios en su barrio.',
    status: 'Cerrado',
    modality: 'Gratuito',
    tags: ['React', 'Node.js'],
    details: '6 h / semana · Gratuito',
    href: '/proyectos/red-oficios',
  },
];

const DetalleProyecto = () => {
  const { projectId } = useParams();
  const { role } = useSession();
  const isCollective = role === 'collective';
  const [applied, setApplied] = useState(false);

  const initials = isCollective ? 'RS' : 'AM';
  const backPath = isCollective ? '/mis-proyectos' : '/proyectos';
  const backLabel = isCollective ? 'Mis proyectos' : 'Explorar proyectos';

  const project = initialProjects.find((item) => item.id === projectId);

  if (!project) {
    return (
      <div className="dashboard-layout">
        <div className="app-page detalle-proyecto-container">
          <PageToolbar
            initials={initials}
            notificationCount={3}
            notificationsTo="/notificaciones"
            profileLabel={isCollective ? 'Menú de organización' : 'Menú de usuario'}
          >
            <li><Link to={backPath}>{backLabel}</Link></li>
            <li aria-current="page">Proyecto no encontrado</li>
          </PageToolbar>

          <main className="main-content">
            <section className="panel project-detail-card" aria-labelledby="not-found-title">
              <h1 id="not-found-title">No encontramos este proyecto</h1>
              <p className="project-description">
                Es posible que el enlace haya cambiado o que el proyecto ya no esté disponible.
              </p>
              <div className="project-detail-footer">
                <Button variant="secondary" to={backPath}>
                  Volver a {backLabel.toLowerCase()}
                </Button>
              </div>
            </section>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-layout">
      <div className="app-page detalle-proyecto-container">
        <PageToolbar
          initials={initials}
          notificationCount={3}
          notificationsTo="/notificaciones"
          profileLabel={isCollective ? 'Menú de organización' : 'Menú de usuario'}
        >
          <li><Link to={backPath}>{backLabel}</Link></li>
          <li aria-current="page">{project.title}</li>
        </PageToolbar>

        <main className="main-content">
          <header className="page-header">
            <h1>Detalle del proyecto</h1>
            <p>
              {isCollective
                ? 'Revisá la información publicada de tu iniciativa.'
                : 'Conocé la propuesta y sumá tu aporte al equipo.'}
            </p>
          </header>

          <article className="panel project-detail-card" aria-labelledby="project-detail-title">
            <div className="project-card-header">
              <div className="project-icon" aria-hidden="true"></div>
              <span
                className={`status-badge ${
                  project.status === 'Abierto' ? 'status-open' : 'status-closed'
                }`}
              >
                {project.status}
              </span>
            </div>

            <div className="project-detail-body">
              <h2 id="project-detail-title" className="project-detail-title">
                {project.title}
              </h2>
              <p className="project-org">{project.org}</p>

              <div className="project-description-block">
                <h3 className="detail-section-label">Descripción</h3>
                <p className="project-description">{project.description}</p>
              </div>

              <div className="project-meta-block">
                <h3 className="detail-section-label">Tecnologías requeridas</h3>
                <ul className="project-tags">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>

              <p className="project-details">{project.details}</p>
            </div>

            <div className="project-detail-footer">
              {isCollective ? (
                <Button variant="secondary" to={`/proyectos/${project.id}/logros`}>
                  Ver logros del proyecto
                </Button>
              ) : (
                <>
                  <Button
                    type="button"
                    disabled={applied || project.status !== 'Abierto'}
                    onClick={() => setApplied(true)}
                  >
                    {applied
                      ? 'Postulación enviada ✓'
                      : project.status === 'Abierto'
                        ? 'Postularme'
                        : 'Convocatoria cerrada'}
                  </Button>

                  {applied && (
                    <p className="apply-feedback" role="status">
                      ¡Tu postulación fue registrada! Podés seguir su estado en Mis postulaciones.
                    </p>
                  )}
                </>
              )}
            </div>
          </article>
        </main>
      </div>
    </div>
  );
};

export default DetalleProyecto;
