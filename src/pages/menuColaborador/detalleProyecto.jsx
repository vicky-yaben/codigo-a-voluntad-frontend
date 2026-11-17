import AppSnackbar from '../../components/ui/AppSnackbar';
import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { Trash2 } from 'lucide-react';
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
                <p>{proyecto.busquedaAbierta ? 'Búsqueda abierta' : 'Búsqueda cerrada'}</p>
                {proyecto.fechaLimiteBusqueda && <p>Fecha límite de búsqueda: {new Date(proyecto.fechaLimiteBusqueda).toLocaleString('es-AR')}</p>}
              </div>
              <div className="project-detail-footer">
                {esColectivo
                  ? <Button variant="secondary" to={presentacion.achievementsHref}>Ver logros del proyecto</Button>
                  : datos.participa
                    ? <Button variant="secondary" to={presentacion.achievementsHref}>Ver logros del proyecto</Button>
                    : <Button type="button" disabled title="La postulación desde esta pantalla todavía no está disponible.">Postularme</Button>}
              </div>
              {esPropietario && <div className="project-detail-footer">
                <Button variant="secondary" to={`/proyectos/${encodeURIComponent(projectId)}/editar`}>Editar proyecto y perfiles</Button>
                {proyecto.estado !== 'Finalizado' && <Button disabled={pendiente} onClick={() => gestionarProyecto('finalizar')}>Finalizar proyecto</Button>}
                <Button variant="danger" disabled={pendiente} onClick={() => gestionarProyecto('eliminar')}><Trash2 size={16} aria-hidden="true" />Eliminar proyecto</Button>
              </div>}
              {errorAccion && <p className="form-error" role="alert">{errorAccion}</p>}
              {role === 'collaborator' && datos.participa && <BajaProyecto key={projectId} proyecto={proyecto}
                onBaja={() => establecerResultado(actual => ({ ...actual,
                  datos: { ...actual.datos, participa: false }, bajaRealizada: true,
                }))} />}
              <p role="status">{resultado?.id === projectId && resultado.bajaRealizada
                ? `Te diste de baja de ${proyecto.titulo}. Ya no participás en este proyecto.` : ''}</p>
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
            {esColectivo && datos.colectivo?.id === user.profileId && <EquipoProyecto key={projectId}
              proyecto={proyecto} onBaja={idColaborador => establecerResultado(actual => ({ ...actual,
                datos: { ...actual.datos, proyecto: { ...actual.datos.proyecto,
                  colaboraciones: actual.datos.proyecto.colaboraciones.filter(item => item.colaborador.idColaborador !== idColaborador),
                } },
              }))} />}
          </>}
        </main>
      </div>
    </div>
  );
}

function EquipoProyecto({ proyecto, onBaja }) {
  const { manejarErrorSesion } = useSession();
  const [seleccionado, setSeleccionado] = useState(null);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState('');
  const [mensaje, setMensaje] = useState('');
  const enCurso = useRef(false);
  const botonRef = useRef(null);
  const tituloRef = useRef(null);
  const colaboradores = [...new Map((proyecto.colaboraciones ?? []).map(item => [
    item.colaborador.idColaborador,
    { id: item.colaborador.idColaborador, idColaboracion: item.id, nombre: item.anonimo ? 'Colaborador anónimo'
      : item.colaborador.usuario || [item.colaborador.nombre, item.colaborador.apellido].filter(Boolean).join(' ') },
  ])).values()];

  async function confirmar() {
    if (!seleccionado || enCurso.current) return;
    enCurso.current = true;
    setEnviando(true);
    setError('');
    try {
      await colaboracionesService.eliminar(seleccionado.idColaboracion);
      onBaja(seleccionado.id);
      setMensaje(`${seleccionado.nombre} fue dado de baja del proyecto.`);
      setSeleccionado(null);
      tituloRef.current?.focus();
    } catch (error) {
      manejarErrorSesion(error);
      setError(error.message);
    } finally {
      enCurso.current = false;
      setEnviando(false);
    }
  }

  return <section className="panel project-team" aria-labelledby="equipo-titulo">
    <h2 id="equipo-titulo" tabIndex={-1} ref={tituloRef}>Colaboradores del proyecto</h2>
    <p>{colaboradores.length} {colaboradores.length === 1 ? 'persona participa' : 'personas participan'} en este proyecto.</p>
    <p role="status">{mensaje}</p>
    {colaboradores.length === 0 ? <p>Este proyecto todavía no tiene colaboradores.</p> : <ul className="project-team__list">
      {colaboradores.map(colaborador => <li key={colaborador.id} className="project-team__member">
        <div className="project-team__member-header">
          <h3>{colaborador.nombre}</h3>
          {seleccionado?.id !== colaborador.id && <Button variant="danger" disabled={enviando}
            aria-label={`Dar de baja a ${colaborador.nombre}`} onClick={event => {
              botonRef.current = event.currentTarget;
              setSeleccionado(colaborador); setError(''); setMensaje('');
            }}>Dar de baja</Button>}
        </div>
        {seleccionado?.id === colaborador.id && <div className="project-team__confirmation" aria-busy={enviando}>
          <p>¿Dar de baja a {colaborador.nombre} de {proyecto.titulo}? Se eliminarán sus participaciones en este proyecto. Esta acción es permanente y no se puede deshacer.</p>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="project-withdrawal__actions">
            <Button variant="secondary" autoFocus disabled={enviando} onClick={() => {
              setSeleccionado(null); setError(''); requestAnimationFrame(() => botonRef.current?.focus());
            }}>Cancelar</Button>
            <Button variant="danger" disabled={enviando} onClick={confirmar}>
              {enviando ? 'Procesando baja…' : 'Confirmar baja permanente'}
            </Button>
          </div>
        </div>}
      </li>)}
    </ul>}
  </section>;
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
