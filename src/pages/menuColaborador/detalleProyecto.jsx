import AppSnackbar from '../../components/ui/AppSnackbar';
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { Trash2 } from 'lucide-react';
import { useDatosCuenta, useSession } from '../../context/SessionContext';
import { proyectosService } from '../../services/proyectosService';
import { colectivoService } from '../../services/colectivoService';
import { presentarProyecto } from '../../utils/datosProyectos';
import PageToolbar from '../../components/navigation/PageToolbar';
import Button from '../../components/ui/Button';
import './detalleProyecto.css';

export default function DetalleProyecto() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { user, role, manejarErrorSesion } = useSession();
  const cuenta = useDatosCuenta();
  const [resultado, establecerResultado] = useState(null);
  const [pendiente, setPendiente] = useState(false);
  const [errorAccion, setErrorAccion] = useState('');
  const esColectivo = role === 'collective';
  const volverA = esColectivo ? '/mis-proyectos' : '/proyectos';
  const etiquetaVolver = esColectivo ? 'Mis proyectos' : 'Explorar proyectos';

  useEffect(() => {
    const controlador = new AbortController();
    const opciones = { signal: controlador.signal };

    async function cargarProyecto() {
      let proyecto;
      try {
        proyecto = await proyectosService.obtenerPorId(projectId, opciones);
        const colectivos = user.role === 'colectivo'
          ? [await colectivoService.obtenerPorId(user.profileId, opciones)]
          : await colectivoService.obtenerTodos(opciones);
        const colectivo = colectivos.find(colectivo =>
          colectivo.proyectos.some(propio => propio.idProyecto === proyecto.idProyecto)
        );
        if (!controlador.signal.aborted) {
          establecerResultado({ id: projectId, datos: { proyecto, colectivo } });
        }
      } catch (error) {
        if (!controlador.signal.aborted) {
          manejarErrorSesion(error);
          establecerResultado({ id: projectId, error, noEncontrado: !proyecto && error.status === 404 });
        }
      }
    }

    cargarProyecto();
    return () => controlador.abort();
  }, [projectId, user, manejarErrorSesion]);

  const datos = resultado?.id === projectId ? resultado.datos : null;
  const error = resultado?.id === projectId ? resultado.error : null;
  const noEncontrado = resultado?.id === projectId && resultado.noEncontrado;
  const proyecto = datos?.proyecto;
  const presentacion = proyecto ? presentarProyecto(proyecto, datos.colectivo) : null;
  const esPropietario = esColectivo && !!datos?.colectivo;

  async function gestionarProyecto(accion) {
    if (!window.confirm(accion === 'eliminar' ? '¿Eliminar este proyecto?' : '¿Finalizar este proyecto?')) return;
    setPendiente(true);
    setErrorAccion('');
    try {
      if (accion === 'eliminar') {
        await proyectosService.eliminar(projectId);
        navigate('/mis-proyectos');
      } else {
        await proyectosService.finalizar(user.profileId, projectId);
        establecerResultado(actual => ({ ...actual, datos: { ...actual.datos, proyecto: { ...actual.datos.proyecto, estado: 'Finalizado' } } }));
      }
    } catch (error) { manejarErrorSesion(error); setErrorAccion(error.message); }
    finally { setPendiente(false); }
  }

  return (
    <div className="dashboard-layout">
      <div className="app-page detalle-proyecto-container">
        <PageToolbar
          initials={cuenta.iniciales}
          notificationCount={cuenta.sinLeer}
          notificationsTo="/notificaciones"
          profileLabel={esColectivo ? 'Menú de organización' : 'Menú de usuario'}
        >
          <li><Link to={volverA}>{etiquetaVolver}</Link></li>
          <li aria-current="page">{proyecto?.titulo ?? (noEncontrado ? 'Proyecto no encontrado' : 'Detalle del proyecto')}</li>
        </PageToolbar>

        <main className="main-content">
          {cuenta.error && <AppSnackbar severity="error">{cuenta.error}</AppSnackbar>}
          {!proyecto && !error && <p role="status">Cargando el proyecto…</p>}
          {error && (
            <section className="panel project-detail-card" aria-labelledby="error-proyecto">
              <h1 id="error-proyecto">{noEncontrado ? 'No encontramos este proyecto' : 'No pudimos cargar el proyecto'}</h1>
              <AppSnackbar severity="error">{error.message}</AppSnackbar>
              <div className="project-detail-footer">
                <Button variant="secondary" to={volverA}>Volver a {etiquetaVolver.toLowerCase()}</Button>
              </div>
            </section>
          )}
          {proyecto && <>
            <header className="page-header">
              <h1>Detalle del proyecto</h1>
              <p>{esColectivo ? 'Revisá la información publicada de tu iniciativa.' : 'Conocé la propuesta y sumá tu aporte al equipo.'}</p>
            </header>
            <article className="panel project-detail-card" aria-labelledby="project-detail-title">
              <div className="project-card-header">
                <div className="project-icon" aria-hidden="true" />
                <span className={`status-badge ${proyecto.estado === 'Abierto' ? 'status-open' : 'status-closed'}`}>
                  {proyecto.estado}
                </span>
              </div>
              <div className="project-detail-body">
                <h2 id="project-detail-title" className="project-detail-title">{proyecto.titulo}</h2>
                {presentacion.org && <p className="project-org">{presentacion.org}</p>}
                <div className="project-description-block">
                  <h3 className="detail-section-label">Descripción</h3>
                  <p className="project-description">{proyecto.descripcion || 'Este proyecto no tiene descripción.'}</p>
                </div>
                <div className="project-meta-block">
                  <h3 className="detail-section-label">Tecnologías requeridas</h3>
                  <ul className="project-tags">
                    {presentacion.tags.map(habilidad => <li key={habilidad}>{habilidad}</li>)}
                  </ul>
                </div>
                <p className="project-details">{presentacion.details}</p>
                <p>{proyecto.busquedaAbierta ? 'Búsqueda abierta' : 'Búsqueda cerrada'}</p>
                {proyecto.fechaLimiteBusqueda && <p>Fecha límite de búsqueda: {new Date(proyecto.fechaLimiteBusqueda).toLocaleString('es-AR')}</p>}
              </div>
              <div className="project-detail-footer">
                {esColectivo
                  ? <Button variant="secondary" to={presentacion.achievementsHref}>Ver logros del proyecto</Button>
                  : <Button type="button" disabled title="La postulación desde esta pantalla todavía no está disponible.">Postularme</Button>}
              </div>
              {esPropietario && <div className="project-detail-footer">
                <Button variant="secondary" to={`/proyectos/${encodeURIComponent(projectId)}/editar`}>Editar proyecto y perfiles</Button>
                {proyecto.estado !== 'Finalizado' && <Button disabled={pendiente} onClick={() => gestionarProyecto('finalizar')}>Finalizar proyecto</Button>}
                <Button variant="danger" disabled={pendiente} onClick={() => gestionarProyecto('eliminar')}><Trash2 size={16} aria-hidden="true" />Eliminar proyecto</Button>
              </div>}
              {errorAccion && <p className="form-error" role="alert">{errorAccion}</p>}
            </article>
            <section className="panel project-detail-profiles" aria-labelledby="perfiles-detalle">
              <h2 id="perfiles-detalle">Perfiles requeridos</h2>
              {proyecto.perfilesRequeridos.map(perfil => <article key={perfil.id}>
                <h3>{perfil.descripcion}</h3>
                <p>Requeridas: {perfil.habilidadesRequeridas.map(habilidad => habilidad.titulo).join(' · ')}</p>
                {!!perfil.habilidadesOpcionales.length && <p>Opcionales: {perfil.habilidadesOpcionales.map(habilidad => habilidad.titulo).join(' · ')}</p>}
                <p>{perfil.cantidadDeHoras} h · {perfil.horasCompromiso} · {perfil.tipoModalidad}</p>
                <p>Cupo: {perfil.limiteColaboraciones ?? 'Sin tope'}{perfil.cuposDisponibles != null && ` · Disponibles: ${perfil.cuposDisponibles}`}</p>
              </article>)}
            </section>
          </>}
        </main>
      </div>
    </div>
  );
}
