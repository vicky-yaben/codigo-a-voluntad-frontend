import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { CheckCircle2, Plus } from 'lucide-react';
import PageToolbar from '../../components/navigation/PageToolbar';
import Button from '../../components/ui/Button';
import './crearPerfiles.css';

const initialProfiles = [
  {
    id: 'frontend',
    title: 'Desarrollo frontend',
    tags: 'React · Accesibilidad',
    details: '6 h · Semanal · Gratuito',
    status: 'open',
    statusLabel: 'Búsqueda abierta',
    assignee: null,
  },
  {
    id: 'backend',
    title: 'Desarrollo backend',
    tags: 'Node.js · MongoDB',
    details: '6 h · Semanal · Gratuito',
    status: 'covered',
    statusLabel: 'Cubierto',
    assignee: {
      initials: 'LP',
      name: 'Lucía Pérez',
    },
  },
];

const ArmarEquipo = () => {
  const navigate = useNavigate();
  const [profiles, setProfiles] = useState(initialProfiles);

  const organization = {
    initials: 'RS',
    unreadNotifications: 3,
  };

  const handleAddProfile = () => {
    const nextNumber = profiles.length + 1;
    setProfiles((prev) => [
      ...prev,
      {
        id: `perfil-${Date.now()}`,
        title: `Diseño UX/UI #${nextNumber}`,
        tags: 'Figma · Investigación',
        details: '4 h · Semanal · Gratuito',
        status: 'open',
        statusLabel: 'Búsqueda abierta',
        assignee: null,
      },
    ]);
  };

  const handleRemoveProfile = (id) => {
    if (profiles.length <= 1) return;
    setProfiles((prev) => prev.filter((profile) => profile.id !== id));
  };

  return (
    <div className="dashboard-layout">
      <div className="app-page crear-perfiles-container">
        <PageToolbar
          initials={organization.initials}
          notificationCount={organization.unreadNotifications}
          notificationsTo="/notificaciones"
          profileLabel="Menú de organización"
        >
          <li><Link to="/mis-proyectos">Mis proyectos</Link></li>
          <li><Link to="/crear-proyecto">Crear proyecto</Link></li>
          <li aria-current="page">Perfiles</li>
        </PageToolbar>

        <main className="main-content">
          <header className="page-header page-header-with-action">
            <div>
              <h1>Armá el equipo ideal</h1>
              <p>Paso 2 de 2 · Conservá al menos un perfil.</p>
            </div>
            <Button type="button" className="btn-add-profile" onClick={handleAddProfile}>
              <Plus size={18} aria-hidden="true" />
              Agregar perfil
            </Button>
          </header>

          {/* Listado de perfiles requeridos */}
          <section className="profiles-section" aria-labelledby="profiles-heading">
            <h2 id="profiles-heading" className="sr-only">
              Perfiles requeridos para el proyecto
            </h2>

            <div className="profiles-grid">
              {profiles.map(({ id, title, tags, details, status, statusLabel, assignee }) => (
                <article className="panel profile-card" key={id}>
                  <header className="profile-card-header">
                    <span
                      className={`status-badge ${
                        status === 'open' ? 'badge-warning' : 'badge-success'
                      }`}
                    >
                      {statusLabel}
                    </span>
                  </header>

                  <div className="profile-card-body">
                    <h3 className="profile-title">{title}</h3>
                    <p className="profile-tags">{tags}</p>
                    <p className="profile-details">{details}</p>
                  </div>

                  {assignee ? (
                    <div className="profile-card-footer assigned-footer">
                      <div className="assigned-user">
                        <div className="avatar small-avatar" aria-hidden="true">
                          {assignee.initials}
                        </div>
                        <span className="assigned-name">{assignee.name}</span>
                      </div>
                      <Button
                        variant="ghost"
                        type="button"
                        className="btn-link-action"
                        aria-label={`Editar perfil de ${title}`}
                      >
                        Editar perfil
                      </Button>
                    </div>
                  ) : (
                    <div className="profile-card-footer">
                      <Button
                        variant="ghost"
                        type="button"
                        className="btn-link-action"
                        aria-label={`Editar perfil de ${title}`}
                      >
                        Editar perfil
                      </Button>
                      <Button
                        variant="ghost"
                        type="button"
                        className="btn-link-action text-danger"
                        disabled={profiles.length <= 1}
                        aria-label={`Eliminar perfil de ${title}`}
                        onClick={() => handleRemoveProfile(id)}
                      >
                        Eliminar
                      </Button>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>

          {/* Banner de estado y formulario de publicación final */}
          <form
            className="project-publish-section"
            aria-labelledby="publish-heading"
            onSubmit={(e) => {
              e.preventDefault();
              navigate('/mis-proyectos');
            }}
          >
            <h2 id="publish-heading" className="sr-only">
              Publicación del proyecto
            </h2>

            <div className="status-banner banner-success" role="status">
              <span className="banner-icon" aria-hidden="true">
                <CheckCircle2 size={22} strokeWidth={2} />
              </span>
              <div>
                <p className="banner-title">Listo para publicar</p>
                <p className="banner-text">
                  Conservá al menos un perfil con una habilidad requerida.
                </p>
              </div>
            </div>

            <div className="form-actions form-actions--end publish-actions">
              <Button variant="secondary" to="/crear-proyecto">
                Volver al paso 1
              </Button>
              <Button type="submit">
                Publicar proyecto
              </Button>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
};

export default ArmarEquipo;
