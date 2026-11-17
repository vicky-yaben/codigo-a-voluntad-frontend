import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router';
import { useDatosCuenta, useSession } from '../../context/SessionContext';
import { proyectosService } from '../../services/proyectosService';
import { colectivoService } from '../../services/colectivoService';
import { colaboracionesService } from '../../services/colaboracionesService';
import { presentarProyecto } from '../../utils/datosProyectos';
import PageToolbar from '../../components/navigation/PageToolbar';
import Button from '../../components/ui/Button';
import './detalleProyecto.css';

export default function DetalleProyecto() {
  const { projectId } = useParams();
  const { user, role, manejarErrorSesion } = useSession();
  const cuenta = useDatosCuenta();
  const [resultado, establecerResultado] = useState(null);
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
        const colaboraciones = user.role === 'colaborador'
          ? await colaboracionesService.obtenerTodas(opciones) : [];
        const participa = colaboraciones.some(item => item.proyecto?.idProyecto === projectId);
        if (!controlador.signal.aborted) {
          establecerResultado({ id: projectId, datos: { proyecto, colectivo, participa } });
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
          {cuenta.error && <p className="form-error" role="alert">{cuenta.error}</p>}
          {!proyecto && !error && <p role="status">Cargando el proyecto…</p>}
          {error && (
            <section className="panel project-detail-card" aria-labelledby="error-proyecto">
              <h1 id="error-proyecto">{noEncontrado ? 'No encontramos este proyecto' : 'No pudimos cargar el proyecto'}</h1>
              <p className="form-error" role="alert">{error.message}</p>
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
                <h2 id="project-detail-title" className="project-detail-title" tabIndex={-1}>{proyecto.titulo}</h2>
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
              </div>
              <div className="project-detail-footer">
                {esColectivo
                  ? <Button variant="secondary" to={presentacion.achievementsHref}>Ver logros del proyecto</Button>
                  : datos.participa
                    ? <Button variant="secondary" to={presentacion.achievementsHref}>Ver logros del proyecto</Button>
                    : <Button type="button" disabled title="La postulación desde esta pantalla todavía no está disponible.">Postularme</Button>}
              </div>
              {role === 'collaborator' && datos.participa && <BajaProyecto key={projectId} proyecto={proyecto}
                onBaja={() => establecerResultado(actual => ({ ...actual,
                  datos: { ...actual.datos, participa: false }, bajaRealizada: true,
                }))} />}
              <p role="status">{resultado?.id === projectId && resultado.bajaRealizada
                ? `Te diste de baja de ${proyecto.titulo}. Ya no participás en este proyecto.` : ''}</p>
            </article>
          </>}
        </main>
      </div>
    </div>
  );
}

function BajaProyecto({ proyecto, onBaja }) {
  const { user, manejarErrorSesion } = useSession();
  const [confirmando, setConfirmando] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState('');
  const enCurso = useRef(false);
  const botonRef = useRef(null);

  async function confirmar() {
    if (enCurso.current) return;
    enCurso.current = true;
    setEnviando(true);
    setError('');
    try {
      await colaboracionesService.abandonarProyecto(user.profileId, proyecto.idProyecto);
      onBaja();
      document.getElementById('project-detail-title')?.focus();
    } catch (error) {
      manejarErrorSesion(error);
      setError(error.message);
    } finally {
      enCurso.current = false;
      setEnviando(false);
    }
  }

  return <section className="project-withdrawal" aria-label="Baja del proyecto" aria-busy={enviando}>
    {confirmando ? <>
      <h3>¿Darte de baja de {proyecto.titulo}?</h3>
      <p>Dejarás de participar en este proyecto. Esta acción es permanente y no se puede deshacer.</p>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="project-withdrawal__actions">
        <Button variant="secondary" autoFocus disabled={enviando} onClick={() => {
          setConfirmando(false); setError(''); requestAnimationFrame(() => botonRef.current?.focus());
        }}>Cancelar</Button>
        <Button variant="danger" disabled={enviando} onClick={confirmar}>
          {enviando ? 'Procesando baja…' : 'Confirmar baja permanente'}
        </Button>
      </div>
    </> : <Button ref={botonRef} variant="danger" onClick={() => setConfirmando(true)}>Darse de baja</Button>}
  </section>;
}
