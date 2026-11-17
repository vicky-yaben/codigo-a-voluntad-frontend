import AppSnackbar from '../../components/ui/AppSnackbar';
import { presentarProyecto } from '../../utils/datosProyectos';
import { useEffect, useState } from 'react';
import { Settings } from 'lucide-react';
import { Link } from 'react-router';
import PageToolbar from '../../components/navigation/PageToolbar';
import Button from '../../components/ui/Button';
import { getProfileEditPath, useSession } from '../../context/SessionContext';
import { colectivoService } from '../../services/colectivoService';
import { proyectosService } from '../../services/proyectosService';
import { colaboracionesService } from '../../services/colaboracionesService';
import { postulacionesService } from '../../services/postulacionesService';
import { notificacionesService } from '../../services/notificacionesService';

export default function InicioColectivo() {
  const { user, manejarErrorSesion } = useSession();
  const [datos, establecerDatos] = useState(null);
  const [error, establecerError] = useState('');

  useEffect(() => {
    const controlador = new AbortController();
    const opciones = { signal: controlador.signal };

    async function cargarInicio() {
      try {
        const [perfil, proyectos, colaboraciones, notificaciones] = await Promise.all([
          colectivoService.obtenerPorId(user.profileId, opciones),
          proyectosService.obtenerPropios(user, opciones),
          colaboracionesService.obtenerTodas(opciones),
          notificacionesService.obtenerPorColectivo(user.profileId, opciones)
        ]);
        const postulaciones = (await Promise.all(proyectos.map(proyecto =>
          postulacionesService.obtenerPorProyecto(user.profileId, proyecto.idProyecto, opciones)
        ))).flat();
        if (!controlador.signal.aborted) {
          establecerDatos({ perfil, proyectos, colaboraciones, postulaciones, notificaciones });
        }
      } catch (error) {
        if (!controlador.signal.aborted) {
          manejarErrorSesion(error);
          establecerError(error.message);
        }
      }
    }

    cargarInicio();
    window.addEventListener('focus', cargarInicio);
    return () => { controlador.abort(); window.removeEventListener('focus', cargarInicio); };
  }, [user, manejarErrorSesion]);

  const nombre = datos ? datos.perfil.nombre.trim() || user.usuario : '';
  const iniciales = nombre.split(/\s+/).slice(0, 2).map(parte => parte[0]).join('').toUpperCase();
  const metricas = datos ? [
    { id: 'proyectos', valor: datos.proyectos.length, titulo: 'Proyectos' },
    { id: 'postulaciones', valor: datos.postulaciones.filter(postulacion => postulacion.estado === 'Pendiente').length, titulo: 'Postulaciones pendientes' },
    { id: 'colaboradores', valor: new Set(datos.colaboraciones.map(colaboracion => colaboracion.colaborador?.idColaborador).filter(Boolean)).size, titulo: 'Colaboradores' }
  ] : [];
  const proyectosActivos = datos?.proyectos.filter(proyecto => proyecto.estado === 'Abierto') ?? [];

  return (
    <div className="dashboard-layout">
      <div className="app-page inicio-colectivo-container">
        <PageToolbar
          initials={iniciales}
          notificationCount={datos?.notificaciones.filter(notificacion => !notificacion.leida).length}
          notificationsTo="/notificaciones"
          profileLabel="Menú de organización"
        >
          <li aria-current="page">Organización</li>
        </PageToolbar>
        <main className="main-content">
          <header className="dashboard-greeting">
            <div className="greeting-text">
              <h1>{nombre ? `Hola, ${nombre}` : 'Hola'}</h1>
              <p>Todo lo que está pasando en tu comunidad.</p>
            </div>
            <Button variant="icon" to={getProfileEditPath(user)} className="btn-settings" aria-label="Editar perfil de la organización">
              <Settings size={20} strokeWidth={2} aria-hidden="true" />
            </Button>
          </header>
          <section className="hero-banner organization-banner" aria-labelledby="banner-title">
            <div className="banner-content">
              <h2 id="banner-title">Las buenas ideas<br />crecen en equipo.</h2>
              <p>Revisá postulaciones y acompañá a tu equipo.</p>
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
          <section className="recommended-projects" aria-labelledby="projects-title">
            <h2 id="projects-title">Proyectos en marcha</h2>
            {datos && proyectosActivos.length === 0 && <p>No tenés proyectos en marcha.</p>}
            <div className="projects-grid">
              {proyectosActivos.map(proyecto => presentarProyecto(proyecto, datos.perfil)).map(({ id, title, org, status, tags, details, href }) => (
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
