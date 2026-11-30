import AppSnackbar from '../../components/ui/AppSnackbar';
import { useSession, obtenerIniciales } from '../../context/SessionContext';
import { useEffect, useState } from 'react';
import { Mail } from 'lucide-react';
import PageToolbar from '../../components/navigation/PageToolbar';
import Button from '../../components/ui/Button';
import { notificacionesService } from '../../services/notificacionesService';
import { colaboradorService } from '../../services/colaboradorService';
import { colectivoService } from '../../services/colectivoService';
import './notificaciones.css';

export default function Notificaciones() {
  const { user, manejarErrorSesion } = useSession();
  const [notificaciones, establecerNotificaciones] = useState(null);
  const [perfil, establecerPerfil] = useState(null);
  const [error, establecerError] = useState('');
  const [mensaje, setMensaje] = useState('');
  const esColaborador = user.role === 'colaborador';

  useEffect(() => {
    const controlador = new AbortController();

    async function cargarNotificaciones() {
      try {
        const opciones = { signal: controlador.signal };
        const servicio = user.role === 'colaborador' ? colaboradorService : colectivoService;
        const [perfil, resultado] = await Promise.all([
          servicio.obtenerPorId(user.profileId, opciones),
          user.role === 'colaborador' ? notificacionesService.obtenerPorColaborador(user.profileId, opciones)
            : notificacionesService.obtenerPorColectivo(user.profileId, opciones)
        ]);
        if (!controlador.signal.aborted) {
          establecerPerfil(perfil);
          establecerNotificaciones(resultado);
        }
      } catch (error) {
        if (!controlador.signal.aborted) {
          manejarErrorSesion(error);
          establecerError(error.message);
        }
      }
    }

    cargarNotificaciones();
    window.addEventListener('focus', cargarNotificaciones);
    return () => { controlador.abort(); window.removeEventListener('focus', cargarNotificaciones); };
  }, [user, manejarErrorSesion]);

  async function marcarComoLeida(idNotificacion) {
    establecerError('');
    setMensaje('');
    try {
      const actualizada = await notificacionesService.marcarComoLeida(idNotificacion, user.role);
      establecerNotificaciones(actuales => actuales.map(notificacion =>
        notificacion.idNotificacion === idNotificacion ? actualizada : notificacion
      ));
      setMensaje('Notificación marcada como leída.');
    } catch (error) {
      manejarErrorSesion(error);
      establecerError(error.message);
    }
  }

  const lista = notificaciones;
  const sinLeer = lista?.filter(notificacion => !notificacion.leida).length;

  return (
    <div className="dashboard-layout">
      <div className="app-page notificaciones-page-container">
        <PageToolbar
          initials={perfil ? obtenerIniciales(`${perfil.nombre?.trim() || user.usuario} ${perfil.apellido ?? ''}`) : ''}
          notificationCount={sinLeer}
          notificationsTo="/notificaciones"
          active
        >
          <li aria-current="page">Notificaciones</li>
        </PageToolbar>
        <main className="main-content">
          <header className="page-header">
            <h1>Lo nuevo en tu comunidad</h1>
            <p>Invitaciones y novedades, en un solo lugar.</p>
          </header>
          {error && <AppSnackbar severity="error">{error}</AppSnackbar>}
          {mensaje && <AppSnackbar severity="success" onClose={() => setMensaje('')}>{mensaje}</AppSnackbar>}
          {!lista && !error && <p role="status">Cargando notificaciones…</p>}
          <section className="notifications-list" aria-labelledby="notifications-heading">
            <h2 id="notifications-heading" className="sr-only">Listado de notificaciones</h2>
            {lista?.length === 0 && <p>No tenés notificaciones por ahora.</p>}
            {lista?.map(({ idNotificacion, idProyecto, mensaje, fechaCreacion, leida }) => (
              <article key={idNotificacion} className={`panel notification-card ${leida ? 'read-notification' : 'unread-notification'}`}>
                <header className="notification-header">
                  <span className="notification-icon icon-primary" aria-hidden="true"><Mail size={18} strokeWidth={2} /></span>
                  <h3 className="notification-title">{esColaborador ? 'Invitación a un proyecto' : 'Nueva postulación'}</h3>
                </header>

                <div className="notification-body">
                  <p>{mensaje}</p>
                </div>

                <div className="notification-footer">
                  {!esColaborador && <Button variant="secondary" to={`/proyectos/${encodeURIComponent(idProyecto)}`}>
                    Ver postulaciones del proyecto
                  </Button>}
                  <p className="notification-meta">
                    <span className={`status-text ${leida ? 'text-muted' : 'text-primary'}`}>{leida ? 'Leída' : 'Sin leer'}</span>
                    {' · '}
                    <time dateTime={fechaCreacion}>{new Date(fechaCreacion).toLocaleString('es-AR')}</time>
                    {!leida && <>
                      {' · '}
                      <Button variant="ghost" type="button" className="btn-link-action" onClick={() => marcarComoLeida(idNotificacion)}>
                        Marcar como leída
                      </Button>
                    </>}
                  </p>
                </div>
              </article>
            ))}
          </section>
        </main>
      </div>
    </div>
  );
}
