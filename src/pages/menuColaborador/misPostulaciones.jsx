import AppSnackbar from '../../components/ui/AppSnackbar';
import { useSession, useDatosCuenta, obtenerIniciales } from '../../context/SessionContext';
import { postulacionesService } from '../../services/postulacionesService';
import { estadosPostulacion } from '../../utils/datosPostulaciones';
import PageToolbar from '../../components/navigation/PageToolbar';
import Button from '../../components/ui/Button';
import { useEffect, useRef, useState } from 'react';
import './misPostulaciones.css';

const PostulacionesEnviadas = () => {
  const [selectedStatus, setSelectedStatus] = useState('all');

  const { user, manejarErrorSesion } = useSession();
  const cuenta = useDatosCuenta();
  const [datos, establecerDatos] = useState(null);
  const [error, establecerError] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [cancelando, setCancelando] = useState(null);
  const cancelandoRef = useRef(false);
  useEffect(() => {
    const controlador = new AbortController();
    async function cargarPostulaciones() {
      try {
        const resultado = await postulacionesService.obtenerPorColaborador(user.profileId, { signal: controlador.signal });
        if (!controlador.signal.aborted) establecerDatos(resultado);
      } catch (error) {
        if (!controlador.signal.aborted) { manejarErrorSesion(error); establecerError(error.message); }
      }
    }
    cargarPostulaciones();
    window.addEventListener('focus', cargarPostulaciones);
    return () => { controlador.abort(); window.removeEventListener('focus', cargarPostulaciones); };
  }, [user.profileId, manejarErrorSesion]);
  const applications = (datos ?? []).map(postulacion => ({
    id: postulacion.idPostulacion,
    initials: postulacion.proyecto ? obtenerIniciales(postulacion.proyecto.titulo) : '—',
    title: postulacion.proyecto?.titulo ?? 'Proyecto eliminado',
    role: postulacion.perfil?.descripcion ?? 'Perfil requerido no disponible',
    status: estadosPostulacion[postulacion.estado].clave,
    statusLabel: postulacion.estado,
    badgeClass: estadosPostulacion[postulacion.estado].clase,
    href: postulacion.proyecto ? '/proyectos/' + encodeURIComponent(postulacion.proyecto.idProyecto) : null
  }));

  const visibleApplications =
    selectedStatus === 'all'
      ? applications
      : applications.filter((app) => app.status === selectedStatus);

  async function cancelar(idPostulacion) {
    if (cancelandoRef.current) return;
    cancelandoRef.current = true;
    setCancelando(idPostulacion);
    establecerError('');
    setMensaje('');
    try {
      const actualizada = await postulacionesService.cancelar(idPostulacion);
      establecerDatos(actuales => actuales.map(item => item.idPostulacion === idPostulacion ? { ...item, ...actualizada } : item));
      setMensaje('Postulación cancelada.');
    } catch (error) { manejarErrorSesion(error); establecerError(error.message); }
    finally { cancelandoRef.current = false; setCancelando(null); }
  }

  return (
    <div className="dashboard-layout">
      <div className="app-page postulaciones-page-container">

        <PageToolbar
          initials={cuenta.iniciales}
          notificationCount={cuenta.sinLeer}
          notificationsTo="/notificaciones"
        >
          <li aria-current="page">Mis postulaciones</li>
        </PageToolbar>

        <main className="main-content">
          <header className="page-header">
            <h1>Tus postulaciones</h1>
            <p>Seguí el estado de cada oportunidad.</p>
          </header>

          {(error || cuenta.error) && <AppSnackbar severity="error">{error || cuenta.error}</AppSnackbar>}
          {mensaje && <AppSnackbar severity="success" onClose={() => setMensaje('')}>{mensaje}</AppSnackbar>}
          {!datos && !error && <p role="status">Cargando postulaciones…</p>}
          <section className="status-filters" aria-label="Filtrar por estado de postulación">
            <Button
              variant="secondary"
              type="button"
              className="filter-pill"
              aria-pressed={selectedStatus === 'all'}
              onClick={() => setSelectedStatus('all')}
            >
              Todas ({datos ? applications.length : '—'})
            </Button>
            <Button
              variant="secondary"
              type="button"
              className="filter-pill pill-pending"
              aria-pressed={selectedStatus === 'pending'}
              onClick={() => setSelectedStatus('pending')}
            >
              Pendientes ({datos ? applications.filter(postulacion => postulacion.status === 'pending').length : '—'})
            </Button>
            <Button
              variant="secondary"
              type="button"
              className="filter-pill pill-accepted"
              aria-pressed={selectedStatus === 'accepted'}
              onClick={() => setSelectedStatus('accepted')}
            >
              Aceptadas ({datos ? applications.filter(postulacion => postulacion.status === 'accepted').length : '—'})
            </Button>
            <Button
              variant="secondary"
              type="button"
              className="filter-pill pill-rejected"
              aria-pressed={selectedStatus === 'rejected'}
              onClick={() => setSelectedStatus('rejected')}
            >
              Rechazadas ({datos ? applications.filter(postulacion => postulacion.status === 'rejected').length : '—'})
            </Button>
            <Button variant="secondary" className="filter-pill" aria-pressed={selectedStatus === 'cancelled'} onClick={() => setSelectedStatus('cancelled')}>
              Canceladas ({datos ? applications.filter(postulacion => postulacion.status === 'cancelled').length : '—'})
            </Button>
          </section>

          <section className="applications-list" aria-labelledby="applications-heading">
            <h2 id="applications-heading" className="sr-only">
              Listado de tus postulaciones
            </h2>

            {datos && visibleApplications.length === 0 && <p>No tenés postulaciones en este estado.</p>}
            {visibleApplications.map(
              ({ id, initials, title, role, statusLabel, badgeClass, href }) => (
                <article className="panel application-card list-view-card" key={id}>
                  <div className="card-left-group">
                    <div className="avatar project-avatar" aria-hidden="true">
                      {initials}
                    </div>
                    <div className="project-info">
                      <h3 className="project-title">{title}</h3>
                      <p className="project-role">{role}</p>
                    </div>
                  </div>
                  <div className="card-right-actions">
                    <span className={`status-badge ${badgeClass}`}>{statusLabel}</span>
                    {statusLabel === 'Pendiente' && <Button variant="secondary" disabled={!!cancelando}
                      onClick={() => cancelar(id)}>{cancelando === id ? 'Cancelando…' : 'Cancelar postulación'}</Button>}
                    <Button
                      variant="ghost"
                      to={href}
                      className="link-action"
                      aria-label={`Ver proyecto ${title}`}
                    >
                      Ver proyecto ↗
                    </Button>
                  </div>
                </article>
              )
            )}
          </section>
        </main>
      </div>
    </div>
  );
};

export default PostulacionesEnviadas;
