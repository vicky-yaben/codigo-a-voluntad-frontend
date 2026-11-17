import AppSnackbar from '../../components/ui/AppSnackbar';
import { presentarProyecto } from '../../utils/datosProyectos';
import { useEffect, useState } from 'react';
import { Settings } from 'lucide-react';
import { Link } from 'react-router';
import PageToolbar from '../../components/navigation/PageToolbar';
import Button from '../../components/ui/Button';
import { getProfileEditPath, useSession } from '../../context/SessionContext';
import { colaboradorService } from '../../services/colaboradorService';
import { colectivoService } from '../../services/colectivoService';
import { proyectosService } from '../../services/proyectosService';
import { notificacionesService } from '../../services/notificacionesService';

export default function InicioColaborador() {
  const { user, manejarErrorSesion } = useSession();
  const [datos, establecerDatos] = useState(null);
  const [error, establecerError] = useState('');

  useEffect(() => {
    const controlador = new AbortController();
    const opciones = { signal: controlador.signal };

    async function cargarInicio() {
      try {
        const [perfil, recomendados, propios, notificaciones, colectivos] = await Promise.all([
          colaboradorService.obtenerPorId(user.profileId, opciones),
          proyectosService.obtenerRecomendados(user.profileId, opciones),
          proyectosService.obtenerPropios(user, opciones),
          notificacionesService.obtenerPorColaborador(user.profileId, opciones),
          colectivoService.obtenerTodos(opciones)
        ]);
        if (!controlador.signal.aborted) {
          establecerDatos({ perfil, recomendados, propios, notificaciones, colectivos });
        }
      } catch (error) {
        if (!controlador.signal.aborted) {
          manejarErrorSesion(error);
          establecerError(error.message);
        }
      }
    }

    cargarInicio();
    return () => controlador.abort();
  }, [user, manejarErrorSesion]);

  const nombre = datos ? datos.perfil.nombre?.trim() || user.usuario : '';
  const iniciales = datos
    ? `${nombre} ${datos.perfil.apellido ?? ''}`.trim().split(/\s+/).slice(0, 2).map(parte => parte[0]).join('').toUpperCase()
    : '';
  const sinLeer = datos?.notificaciones.filter(notificacion => !notificacion.leida).length;
  const metricas = datos ? [
    { id: 'activos', valor: datos.propios.filter(proyecto => proyecto.estado === 'Abierto').length, titulo: 'Proyectos activos' },
    { id: 'recomendados', valor: datos.recomendados.length, titulo: 'Proyectos recomendados' },
    { id: 'invitaciones', valor: datos.notificaciones.length, titulo: 'Invitaciones recibidas' }
  ] : [];

  const proyectosActivos = (datos?.propios ?? [])
    .filter(proyecto => proyecto.estado === 'Abierto')
    .slice(0, 2)
    .map(proyecto => presentarProyecto(proyecto, datos.colectivos.find(colectivo =>
      colectivo.proyectos.some(propio => propio.idProyecto === proyecto.idProyecto)
    )));

  return (
    <div className="dashboard-layout">
      <div className="app-page inicio-page-container">
        <PageToolbar initials={iniciales} notificationCount={sinLeer} notificationsTo="/notificaciones">
          <li aria-current="page">Colaborador</li>
        </PageToolbar>
        <main className="main-content">
          <header className="dashboard-greeting">
            <div className="greeting-text">
              <h1>{nombre ? `Hola, ${nombre}` : 'Hola'}</h1>
              <p>Hay proyectos que necesitan justo lo que sabés hacer.</p>
            </div>
            <Button variant="icon" to={getProfileEditPath(user)} className="btn-settings" aria-label="Editar mi perfil">
              <Settings size={20} strokeWidth={2} aria-hidden="true" />
            </Button>
          </header>
          <section className="hero-banner" aria-labelledby="banner-title">
            <div className="banner-content">
              <h2 id="banner-title">Tu próxima contribución<br />está más cerca.</h2>
              <p>Explorá proyectos compatibles con vos.</p>
            </div>
          </section>
          {error && <AppSnackbar severity="error">{error}</AppSnackbar>}
          {!datos && !error && <p role="status">Cargando tu inicio…</p>}
          <section className="metrics-grid" aria-label="Resumen de tu actividad">
            {metricas.map(({ id, valor, titulo }) => (
              <article className="panel metric-card" key={id}>
                <p className="metric-value">{valor}</p>
                <h3 className="metric-label">{titulo}</h3>
              </article>
            ))}
          </section>

          <section className="recommended-projects" aria-labelledby="active-projects-title">
            <h2 id="active-projects-title">Proyectos activos</h2>
            {datos && !datos.propios.some(proyecto => proyecto.estado === 'Abierto') && <p>No participás en proyectos activos por ahora.</p>}
            <div className="projects-grid">
              {proyectosActivos.map(({ id, title, org, status, tags, details, href }) => (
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
}
