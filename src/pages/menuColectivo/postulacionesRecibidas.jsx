import AppSnackbar from '../../components/ui/AppSnackbar';
import { useSession, useDatosCuenta, obtenerIniciales } from '../../context/SessionContext';
import { useEffect, useState } from 'react';
import PageToolbar from '../../components/navigation/PageToolbar';
import Button from '../../components/ui/Button';
import { proyectosService } from '../../services/proyectosService';
import { postulacionesService } from '../../services/postulacionesService';
import { estadosPostulacion } from '../../utils/datosPostulaciones';
import './postulacionesRecibidas.css';

export default function PostulacionesRecibidas() {
  const { user, manejarErrorSesion } = useSession();
  const cuenta = useDatosCuenta();
  const [postulaciones, establecerPostulaciones] = useState(null);
  const [estadoSeleccionado, establecerEstado] = useState('Pendiente');
  const [error, establecerError] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [resolviendo, setResolviendo] = useState(false);

  useEffect(() => {
    const controlador = new AbortController();
    const opciones = { signal: controlador.signal };
    async function cargarPostulaciones() {
      try {
        const proyectos = await proyectosService.obtenerPropios(user, opciones);
        const resultado = (await Promise.all(proyectos.map(async proyecto => {
          const recibidas = await postulacionesService.obtenerPorProyecto(user.profileId, proyecto.idProyecto, opciones);
          return recibidas.map(postulacion => ({
            ...postulacion,
            proyecto,
            descripcionPerfil: proyecto.perfilesRequeridos.find(perfil => perfil.id === postulacion.idPerfil)?.descripcion
          }));
        }))).flat();
        if (!controlador.signal.aborted) establecerPostulaciones(resultado);
      } catch (error) {
        if (!controlador.signal.aborted) { manejarErrorSesion(error); establecerError(error.message); }
      }
    }
    cargarPostulaciones();
    window.addEventListener('focus', cargarPostulaciones);
    return () => { controlador.abort(); window.removeEventListener('focus', cargarPostulaciones); };
  }, [user, manejarErrorSesion]);

  async function resolverPostulacion(postulacion, estado) {
    establecerError('');
    setMensaje('');
    setResolviendo(true);
    try {
      const actualizada = await postulacionesService.actualizarEstado(
        user.profileId, postulacion.proyecto.idProyecto, postulacion.idPostulacion, estado
      );
      establecerPostulaciones(actuales => actuales.map(actual => actual.idPostulacion === actualizada.idPostulacion
        ? { ...actual, ...actualizada } : actual));
      setMensaje(estado === 'Aceptada' ? 'Postulación aceptada correctamente.' : 'Postulación rechazada correctamente.');
    } catch (error) {
      manejarErrorSesion(error);
      establecerError(error.message);
    } finally {
      setResolviendo(false);
    }
  }

  const visibles = (postulaciones ?? []).filter(postulacion => !estadoSeleccionado || postulacion.estado === estadoSeleccionado);

  return (
    <div className="dashboard-layout">
      <div className="app-page postulaciones-recibidas-container">
        <PageToolbar initials={cuenta.iniciales} notificationCount={cuenta.sinLeer} notificationsTo="/notificaciones" profileLabel="Menú de organización">
          <li aria-current="page">Postulaciones</li>
        </PageToolbar>
        <main className="main-content">
          <header className="page-header">
            <h1>Talento que quiere sumarse</h1>
            <p>Postulaciones recibidas en tus proyectos</p>
          </header>
          {(error || cuenta.error) && <AppSnackbar severity="error">{error || cuenta.error}</AppSnackbar>}
          {mensaje && <AppSnackbar severity="success" onClose={() => setMensaje('')}>{mensaje}</AppSnackbar>}
          {!postulaciones && !error && <p role="status">Cargando postulaciones…</p>}
          <section className="status-filters" aria-label="Filtrar por estado de postulación">
            {Object.entries(estadosPostulacion).map(([estado, { clave }]) => (
              <Button key={estado} variant="secondary" type="button" className={`filter-pill pill-${clave}`}
                aria-pressed={estadoSeleccionado === estado} onClick={() => establecerEstado(estado)}>
                {estado === 'Pendiente' ? 'Pendientes' : estado === 'Aceptada' ? 'Aceptadas' : estado === 'Cancelada' ? 'Canceladas' : 'Rechazadas'} ({postulaciones ? postulaciones.filter(postulacion => postulacion.estado === estado).length : '—'})
              </Button>
            ))}
            <Button variant="secondary" type="button" className="filter-pill" aria-pressed={!estadoSeleccionado} onClick={() => establecerEstado('')}>
              Todas ({postulaciones?.length ?? '—'})
            </Button>
          </section>
          <section className="applications-list" aria-labelledby="applications-heading">
            <h2 id="applications-heading" className="sr-only">Postulaciones recibidas</h2>
            {postulaciones && visibles.length === 0 && <p>No hay postulaciones en este estado.</p>}
            {visibles.map(postulacion => {
              const colaborador = postulacion.colaborador;
              const nombre = colaborador ? [colaborador.nombre, colaborador.apellido].filter(Boolean).join(' ') || colaborador.usuario : 'Identidad reservada';
              return (
                <article className="panel application-card list-view-card reviewer-card" key={postulacion.idPostulacion}>
                  <header className="card-header-group">
                    <div className="card-left-group">
                      <div className="avatar candidate-avatar" aria-hidden="true">{colaborador ? obtenerIniciales(nombre) : '—'}</div>
                      <div className="candidate-info">
                        <h3 className="candidate-name">{nombre}</h3>
                        <p className="candidate-role">{postulacion.proyecto.titulo} · {postulacion.descripcionPerfil ?? 'Perfil requerido no disponible'}</p>
                        <p>{postulacion.habilidades.map(habilidad => habilidad.titulo).join(' · ')}</p>
                      </div>
                    </div>
                  </header>
                  <div className="card-actions-group">
                    {postulacion.estado === 'Pendiente' ? <>
                      <Button type="button" className="btn-decision" disabled={resolviendo} onClick={() => resolverPostulacion(postulacion, 'Aceptada')}>Aceptar</Button>
                      <Button variant="secondary" type="button" className="btn-decision btn-outline" disabled={resolviendo} onClick={() => resolverPostulacion(postulacion, 'Rechazada')}>Rechazar</Button>
                    </> : <span className={`status-badge ${estadosPostulacion[postulacion.estado].clase}`}>{postulacion.estado}</span>}
                  </div>
                </article>
              );
            })}
          </section>
        </main>
      </div>
    </div>
  );
}
