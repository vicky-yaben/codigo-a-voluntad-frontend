import { useState } from 'react';
import PageToolbar from '../../components/navigation/PageToolbar';
import Button from '../../components/ui/Button';
import './postulacionesRecibidas.css';

const initialCandidates = [
  {
    id: 'ana-martinez',
    initials: 'AM',
    name: 'Ana Martínez',
    role: 'Desarrollo frontend · React',
    status: 'pending',
    profileHref: '/colaboradores/ana-martinez',
  },
  {
    id: 'lucia-perez',
    initials: 'LP',
    name: 'Lucía Pérez',
    role: 'Desarrollo frontend · React',
    status: 'pending',
    profileHref: '/colaboradores/lucia-perez',
  },
  {
    id: 'sofia-garcia',
    initials: 'SG',
    name: 'Sofía García',
    role: 'Desarrollo frontend · React',
    status: 'pending',
    profileHref: '/colaboradores/sofia-garcia',
  },
  {
    id: 'martin-lopez',
    initials: 'ML',
    name: 'Martín López',
    role: 'Diseño UX/UI · Figma',
    status: 'accepted',
    profileHref: '/colaboradores/martin-lopez',
  },
  {
    id: 'carla-gomez',
    initials: 'CG',
    name: 'Carla Gómez',
    role: 'Desarrollo backend · Node.js',
    status: 'accepted',
    profileHref: '/colaboradores/carla-gomez',
  },
  {
    id: 'diego-ruiz',
    initials: 'DR',
    name: 'Diego Ruiz',
    role: 'Gestión de proyectos · Agile',
    status: 'rejected',
    profileHref: '/colaboradores/diego-ruiz',
  },
];

const statusLabels = {
  pending: { label: 'Pendiente', badgeClass: 'badge-pending' },
  accepted: { label: 'Aceptada', badgeClass: 'badge-accepted' },
  rejected: { label: 'Rechazada', badgeClass: 'badge-rejected' },
};

const PostulacionesRecibidas = () => {
  const [candidates, setCandidates] = useState(initialCandidates);
  const [selectedStatus, setSelectedStatus] = useState('pending');

  const organization = {
    initials: 'RS',
    unreadNotifications: 3,
  };

  const pendingCount = candidates.filter((c) => c.status === 'pending').length;
  const acceptedCount = candidates.filter((c) => c.status === 'accepted').length;
  const rejectedCount = candidates.filter((c) => c.status === 'rejected').length;

  const visibleCandidates =
    selectedStatus === 'all'
      ? candidates
      : candidates.filter((c) => c.status === selectedStatus);

  const handleStatusChange = (id, nextStatus) => {
    setCandidates((prev) =>
      prev.map((candidate) =>
        candidate.id === id ? { ...candidate, status: nextStatus } : candidate
      )
    );
  };

  return (
    <div className="dashboard-layout">
      <div className="app-page postulaciones-recibidas-container">
        <PageToolbar
          initials={organization.initials}
          notificationCount={organization.unreadNotifications}
          notificationsTo="/notificaciones"
          profileLabel="Menú de organización"
        >
          <li aria-current="page">Postulaciones</li>
        </PageToolbar>

        <main className="main-content">
          <header className="page-header">
            <h1>Talento que quiere sumarse</h1>
            <p>Red de alimentos · Postulaciones recibidas</p>
          </header>

          {/* Filtros de estado de postulaciones */}
          <section className="status-filters" aria-label="Filtrar por estado de postulación">
            <Button
              variant="secondary"
              type="button"
              className="filter-pill pill-pending"
              aria-pressed={selectedStatus === 'pending'}
              onClick={() => setSelectedStatus('pending')}
            >
              Pendientes ({pendingCount})
            </Button>
            <Button
              variant="secondary"
              type="button"
              className="filter-pill pill-accepted"
              aria-pressed={selectedStatus === 'accepted'}
              onClick={() => setSelectedStatus('accepted')}
            >
              Aceptadas ({acceptedCount})
            </Button>
            <Button
              variant="secondary"
              type="button"
              className="filter-pill pill-rejected"
              aria-pressed={selectedStatus === 'rejected'}
              onClick={() => setSelectedStatus('rejected')}
            >
              Rechazadas ({rejectedCount})
            </Button>
            <Button
              variant="secondary"
              type="button"
              className="filter-pill"
              aria-pressed={selectedStatus === 'all'}
              onClick={() => setSelectedStatus('all')}
            >
              Todas ({candidates.length})
            </Button>
          </section>

          {/* Listado de Postulantes */}
          <section className="applications-list" aria-labelledby="candidates-heading">
            <h2 id="candidates-heading" className="sr-only">
              Listado de candidatos que se postularon
            </h2>

            {visibleCandidates.map(({ id, initials, name, role, status, profileHref }) => {
              const statusInfo = statusLabels[status];

              return (
                <article
                  className="panel application-card list-view-card reviewer-card"
                  key={id}
                >
                  <header className="card-header-group">
                    <div className="card-left-group">
                      <div className="avatar candidate-avatar" aria-hidden="true">
                        {initials}
                      </div>
                      <div className="candidate-info">
                        <h3 className="candidate-name">{name}</h3>
                        <p className="candidate-role">{role}</p>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      to={profileHref}
                      className="link-action"
                      aria-label={`Ver perfil y habilidades de ${name}`}
                    >
                      Ver perfil y habilidades ↗
                    </Button>
                  </header>

                  <div className="card-actions-group">
                    {status === 'pending' ? (
                      <>
                        <Button
                          type="button"
                          className="btn-decision"
                          aria-label={`Aceptar postulación de ${name}`}
                          onClick={() => handleStatusChange(id, 'accepted')}
                        >
                          Aceptar
                        </Button>
                        <Button
                          variant="secondary"
                          type="button"
                          className="btn-decision btn-outline"
                          aria-label={`Rechazar postulación de ${name}`}
                          onClick={() => handleStatusChange(id, 'rejected')}
                        >
                          Rechazar
                        </Button>
                      </>
                    ) : (
                      <span className={`status-badge ${statusInfo.badgeClass}`}>
                        {statusInfo.label}
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </section>
        </main>
      </div>
    </div>
  );
};

export default PostulacionesRecibidas;
