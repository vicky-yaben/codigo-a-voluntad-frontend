import AppSnackbar from '../../components/ui/AppSnackbar';
import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { ArrowRight, BriefcaseBusiness, CalendarDays, Check, CircleCheck, Clock3, FolderKanban, ListChecks, LogOut, Pencil, UserRound, Sparkles, Trash2, Trophy, Users } from 'lucide-react';
import { useDatosCuenta, useSession } from '../../context/SessionContext';
import { proyectosService } from '../../services/proyectosService';
import { colectivoService } from '../../services/colectivoService';
import { colaboracionesService } from '../../services/colaboracionesService';
import { postulacionesService } from '../../services/postulacionesService';
import { presentarProyecto } from '../../utils/datosProyectos';
import PageToolbar from '../../components/navigation/PageToolbar';
import Button from '../../components/ui/Button';
import Checkbox from '../../components/ui/Checkbox';
import { estadosPostulacion } from '../../utils/datosPostulaciones';
import './detalleProyecto.css';

export default function DetalleProyecto() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { user, role, manejarErrorSesion } = useSession();
  const cuenta = useDatosCuenta();
  const [resultado, establecerResultado] = useState(null);
  const [pendiente, setPendiente] = useState(false);
  const [errorAccion, setErrorAccion] = useState('');
  const [resolviendo, setResolviendo] = useState(null);
  const [errorPostulaciones, setErrorPostulaciones] = useState('');
  const [mensajePostulaciones, setMensajePostulaciones] = useState('');
  const resolviendoRef = useRef(false);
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
        const [colaboraciones, postulaciones] = user.role === 'colaborador'
          ? await Promise.all([
            colaboracionesService.obtenerTodas(opciones),
            postulacionesService.obtenerPorColaborador(user.profileId, opciones),
          ]) : [[], await postulacionesService.obtenerPorProyecto(user.profileId, projectId, opciones)];
        const participa = colaboraciones.some(item => item.proyecto?.idProyecto === projectId);
        if (!controlador.signal.aborted) {
          establecerResultado({ id: projectId, datos: { proyecto, colectivo, participa, colaboraciones, postulaciones } });
        }
      } catch (error) {
        if (!controlador.signal.aborted) {
          manejarErrorSesion(error);
          establecerResultado({ id: projectId, error, noEncontrado: !proyecto && error.status === 404 });
        }
      }
    }

    cargarProyecto();
    window.addEventListener('focus', cargarProyecto);
    return () => { controlador.abort(); window.removeEventListener('focus', cargarProyecto); };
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

  async function resolverPostulacion(postulacion, estado) {
    if (resolviendoRef.current) return;
    resolviendoRef.current = true;
    setResolviendo(postulacion.idPostulacion);
    setErrorPostulaciones('');
    setMensajePostulaciones('');
    let guardada = false;
    try {
      const actualizada = await postulacionesService.actualizarEstado(user.profileId, projectId, postulacion.idPostulacion, estado);
      guardada = true;
      establecerResultado(actual => actual?.id === projectId ? { ...actual, datos: { ...actual.datos,
        postulaciones: actual.datos.postulaciones.map(item => item.idPostulacion === actualizada.idPostulacion ? actualizada : item),
      } } : actual);
      if (estado === 'Aceptada') {
        const proyectoActualizado = await proyectosService.obtenerPorId(projectId);
        establecerResultado(actual => actual?.id === projectId ? { ...actual, datos: { ...actual.datos, proyecto: proyectoActualizado } } : actual);
      }
      setMensajePostulaciones(estado === 'Aceptada' ? 'Postulación aceptada. El equipo y los cupos se actualizaron.' : 'Postulación rechazada.');
    } catch (error) {
      manejarErrorSesion(error);
      setErrorPostulaciones(guardada ? 'La decisión se guardó, pero no pudimos actualizar el proyecto. Volvé a abrir el detalle.' : error.message);
    } finally {
      resolviendoRef.current = false;
      setResolviendo(null);
    }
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
                <span className="project-detail-symbol"><FolderKanban size={24} aria-hidden="true" /></span>
                <div className="project-detail-header-actions">
                  <span className={`status-badge ${proyecto.estado === 'Abierto' ? 'status-open' : 'status-closed'}`}>
                    {proyecto.estado}
                  </span>
                  {esPropietario && <Button variant="icon" to={`/proyectos/${encodeURIComponent(projectId)}/editar`}
                    aria-label="Editar proyecto y perfiles" title="Editar proyecto y perfiles"><Pencil size={18} aria-hidden="true" /></Button>}
                </div>
              </div>
              <div className="project-detail-body">
                <div className="project-detail-heading">
                  <h2 id="project-detail-title" className="project-detail-title" tabIndex={-1}>{proyecto.titulo}</h2>
                  {presentacion.org && <p className="project-org">{presentacion.org}</p>}
                </div>
                <div className="project-detail-overview">
                  <div className="project-description-block">
                    <h3 className="detail-section-label">Sobre el proyecto</h3>
                    <p className="project-description">{proyecto.descripcion || 'Este proyecto no tiene descripción.'}</p>
                    <h3 className="detail-section-label">Habilidades del equipo</h3>
                    <ul className="project-tags">
                      {presentacion.tags.map(habilidad => <li key={habilidad}>{habilidad}</li>)}
                    </ul>
                  </div>
                  <dl className="project-detail-facts">
                    <div><dt><Users size={16} aria-hidden="true" />Convocatoria</dt>
                      <dd>{proyecto.busquedaAbierta ? 'Búsqueda abierta' : 'Búsqueda cerrada'}</dd></div>
                    {proyecto.fechaLimiteBusqueda && <div><dt><CalendarDays size={16} aria-hidden="true" />Fecha límite</dt>
                      <dd>{new Date(proyecto.fechaLimiteBusqueda).toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric' })}</dd></div>}
                    <div><dt><BriefcaseBusiness size={16} aria-hidden="true" />Dedicación y modalidad</dt><dd>{presentacion.details}</dd></div>
                  </dl>
                </div>
              </div>
              <div className="project-detail-footer">
                {(esColectivo || datos.participa) && <Button variant="secondary" to={presentacion.achievementsHref}><Trophy size={17} aria-hidden="true" />Ver logros</Button>}
                {role === 'collaborator' && <Button variant="secondary" to="/mis-postulaciones">Mis postulaciones<ArrowRight size={17} aria-hidden="true" /></Button>}
              </div>
            </article>
            <section className="project-detail-profiles" aria-labelledby="perfiles-detalle">
              <header className="project-section-heading">
                <span className="project-detail-symbol"><Users size={21} aria-hidden="true" /></span>
                <div><h2 id="perfiles-detalle">Perfiles requeridos</h2><p>Habilidades y dedicación para cada aporte al equipo.</p></div>
                <span className="project-detail-count">{proyecto.perfilesRequeridos.length}</span>
              </header>
              <div className="project-profiles-grid">
                {proyecto.perfilesRequeridos.map(perfil => <article className="panel project-profile-card" key={perfil.id}>
                  <header className="project-profile-heading">
                    <h3>{perfil.descripcion}</h3>
                    <span className={`project-profile-capacity ${perfil.cuposDisponibles === 0 ? 'project-profile-capacity--full' : ''}`}>
                      <Users size={14} aria-hidden="true" />{perfil.cuposDisponibles == null ? 'Sin tope de cupos' : `${perfil.cuposDisponibles} ${perfil.cuposDisponibles === 1 ? 'cupo disponible' : 'cupos disponibles'}`}
                    </span>
                  </header>
                  <div className="project-profile-meta">
                    <span><Clock3 size={15} aria-hidden="true" />{perfil.cantidadDeHoras} h · {perfil.horasCompromiso}</span>
                    <span><BriefcaseBusiness size={15} aria-hidden="true" />{perfil.tipoModalidad === 'contratacion' ? 'Contratación' : perfil.tipoModalidad === 'pago' ? 'Pago' : 'Gratuito'}</span>
                    {perfil.limiteColaboraciones != null && <span><Users size={15} aria-hidden="true" />Cupo total: {perfil.limiteColaboraciones}</span>}
                  </div>
                  <div className="project-profile-skills">
                    <h4><ListChecks size={16} aria-hidden="true" />Habilidades requeridas</h4>
                    <ul className="project-tags">{perfil.habilidadesRequeridas.map(habilidad => <li key={habilidad.codigoHabilidad}>{habilidad.titulo}</li>)}</ul>
                  </div>
                  {!!perfil.habilidadesOpcionales.length && <div className="project-profile-skills project-profile-skills--optional">
                    <h4><Sparkles size={16} aria-hidden="true" />Habilidades opcionales</h4>
                    <ul className="project-tags">{perfil.habilidadesOpcionales.map(habilidad => <li key={habilidad.codigoHabilidad}>{habilidad.titulo}</li>)}</ul>
                  </div>}
                  {role === 'collaborator' && <PostulacionPerfil
                    key={`${projectId}/${perfil.id}`}
                    proyecto={proyecto}
                    perfil={perfil}
                    habilidades={cuenta.perfil?.habilidades}
                    postulaciones={datos.postulaciones}
                    colaboraciones={datos.colaboraciones}
                    onCreada={postulacion => establecerResultado(actual => actual?.id === projectId
                      ? { ...actual, datos: { ...actual.datos, postulaciones: [...actual.datos.postulaciones, postulacion] } }
                      : actual)}
                    onCancelada={postulacion => establecerResultado(actual => actual?.id === projectId
                      ? { ...actual, datos: { ...actual.datos, postulaciones: actual.datos.postulaciones.map(item => item.idPostulacion === postulacion.idPostulacion ? postulacion : item) } }
                      : actual)}
                  />}
                </article>)}
              </div>
            </section>
            {esPropietario && <section className="panel project-received-applications" aria-labelledby="postulaciones-proyecto">
              <header className="project-section-heading">
                <span className="project-detail-symbol"><ListChecks size={21} aria-hidden="true" /></span>
                <div><h2 id="postulaciones-proyecto">Postulaciones del proyecto</h2><p>Revisá los aportes para cada perfil y decidí quién se suma al equipo.</p></div>
                <span className="project-detail-count">{datos.postulaciones.filter(item => item.estado === 'Pendiente').length}</span>
              </header>
              {errorPostulaciones && <AppSnackbar severity="error" onClose={() => setErrorPostulaciones('')}>{errorPostulaciones}</AppSnackbar>}
              {mensajePostulaciones && <AppSnackbar severity="success" onClose={() => setMensajePostulaciones('')}>{mensajePostulaciones}</AppSnackbar>}
              {datos.postulaciones.length === 0 && <p>Este proyecto todavía no recibió postulaciones.</p>}
              <ul className="project-received-applications__list">
                {datos.postulaciones.map(postulacion => <li key={postulacion.idPostulacion} className="project-received-applications__item">
                  <div className="project-received-applications__heading">
                    <div><h3>{postulacion.colaborador
                      ? [postulacion.colaborador.nombre, postulacion.colaborador.apellido].filter(Boolean).join(' ') || postulacion.colaborador.usuario
                      : 'Identidad reservada'}</h3>
                      <p>{proyecto.perfilesRequeridos.find(perfil => perfil.id === postulacion.idPerfil)?.descripcion ?? 'Perfil no disponible'}</p>
                    </div>
                    <span className={`status-badge ${estadosPostulacion[postulacion.estado].clase}`}>{postulacion.estado}</span>
                  </div>
                  <ul className="project-tags">{postulacion.habilidades.map(habilidad => <li key={habilidad.codigoHabilidad}>{habilidad.titulo}</li>)}</ul>
                  {postulacion.estado === 'Pendiente' && <div className="project-received-applications__actions">
                    <Button disabled={!!resolviendo} aria-label={`Aceptar postulación a ${proyecto.perfilesRequeridos.find(perfil => perfil.id === postulacion.idPerfil)?.descripcion ?? 'perfil no disponible'}`}
                      onClick={() => resolverPostulacion(postulacion, 'Aceptada')}><Check size={16} aria-hidden="true" />{resolviendo === postulacion.idPostulacion ? 'Procesando…' : 'Aceptar'}</Button>
                    <Button variant="secondary" disabled={!!resolviendo} onClick={() => resolverPostulacion(postulacion, 'Rechazada')}>Rechazar</Button>
                  </div>}
                </li>)}
              </ul>
            </section>}
            {esColectivo && datos.colectivo?.id === user.profileId && <EquipoProyecto key={projectId}
              proyecto={proyecto} onBaja={idColaborador => establecerResultado(actual => ({ ...actual,
                datos: { ...actual.datos, proyecto: { ...actual.datos.proyecto,
                  colaboraciones: actual.datos.proyecto.colaboraciones.filter(item => item.colaborador.idColaborador !== idColaborador),
                } },
              }))} />}
            {role === 'collaborator' && datos.participa && <BajaProyecto key={projectId} proyecto={proyecto}
              onBaja={() => establecerResultado(actual => ({ ...actual,
                datos: { ...actual.datos, participa: false,
                  colaboraciones: actual.datos.colaboraciones.filter(item => item.proyecto?.idProyecto !== projectId),
                }, bajaRealizada: true,
              }))} />}
            {resultado?.id === projectId && resultado.bajaRealizada && <p role="status">
              Te diste de baja de {proyecto.titulo}. Ya no participás en este proyecto.
            </p>}
            {esPropietario && <section className="panel project-management" aria-labelledby="gestion-proyecto">
              <h2 id="gestion-proyecto">Administrar proyecto</h2>
              {errorAccion && <p className="form-error" role="alert">{errorAccion}</p>}
              {proyecto.estado !== 'Finalizado' && <div className="project-management-row">
                <div><h3>Finalizar proyecto</h3><p>Cerrá el proyecto cuando el equipo haya terminado su trabajo.</p></div>
                <Button variant="secondary" disabled={pendiente} onClick={() => gestionarProyecto('finalizar')}><CircleCheck size={17} aria-hidden="true" />Finalizar proyecto</Button>
              </div>}
              <div className="project-management-row">
                <div><h3>Eliminar proyecto</h3><p>Eliminá este proyecto de forma permanente.</p></div>
                <Button variant="danger" disabled={pendiente} onClick={() => gestionarProyecto('eliminar')}><Trash2 size={17} aria-hidden="true" />Eliminar proyecto</Button>
              </div>
            </section>}
          </>}
        </main>
      </div>
    </div>
  );
}

function PostulacionPerfil({ proyecto, perfil, habilidades, postulaciones, colaboraciones, onCreada, onCancelada }) {
  const { user, manejarErrorSesion } = useSession();
  const [anonimo, setAnonimo] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState('');
  const [mensaje, setMensaje] = useState('');
  const enCurso = useRef(false);
  const postulacionPendiente = postulaciones.find(item => item.idProyecto === proyecto.idProyecto
    && item.idPerfil === perfil.id && item.estado === 'Pendiente');
  const participa = colaboraciones.some(item => item.proyecto?.idProyecto === proyecto.idProyecto && item.idPerfil === perfil.id);
  const faltantes = habilidades ? perfil.habilidadesRequeridas.filter(requerida =>
    !habilidades.some(habilidad => habilidad.codigoHabilidad === requerida.codigoHabilidad)) : [];
  let motivo = '';
  if (participa) motivo = 'Ya participás en este perfil.';
  else if (proyecto.estado !== 'Abierto' || proyecto.busquedaAbierta === false
    || (proyecto.fechaLimiteBusqueda && new Date() > new Date(proyecto.fechaLimiteBusqueda))) motivo = 'La búsqueda de postulaciones está cerrada.';
  else if (perfil.cuposDisponibles === 0) motivo = 'Este perfil no tiene cupos disponibles.';
  else if (!habilidades) motivo = 'Esperando las habilidades de tu cuenta para verificar los requisitos.';
  else if (faltantes.length) motivo = `Te faltan habilidades requeridas: ${faltantes.map(habilidad => habilidad.titulo).join(' · ')}.`;

  async function postularse() {
    if (enCurso.current || motivo || postulacionPendiente) return;
    enCurso.current = true;
    setEnviando(true);
    setError('');
    try {
      const creada = await postulacionesService.crear({
        idProyecto: proyecto.idProyecto, idColaborador: user.profileId, idPerfil: perfil.id, anonimo,
      });
      onCreada(creada);
      setMensaje(`Tu postulación a ${perfil.descripcion} se envió correctamente.`);
    } catch (error) {
      manejarErrorSesion(error);
      setError(error.message);
    } finally {
      enCurso.current = false;
      setEnviando(false);
    }
  }

  async function cancelar() {
    if (enCurso.current) return;
    enCurso.current = true;
    setEnviando(true);
    setError('');
    try {
      const actualizada = await postulacionesService.cancelar(postulacionPendiente.idPostulacion);
      onCancelada(actualizada);
      setMensaje('Postulación cancelada.');
    } catch (error) { manejarErrorSesion(error); setError(error.message); }
    finally { enCurso.current = false; setEnviando(false); }
  }

  return <div className="project-application" aria-busy={enviando}>
    {error && <AppSnackbar severity="error" onClose={() => setError('')}>{error}</AppSnackbar>}
    {mensaje && <AppSnackbar severity="success" onClose={() => setMensaje('')}>{mensaje}</AppSnackbar>}
    {postulacionPendiente ? <>
      <p className="project-application__pending" role="status"><Clock3 size={17} aria-hidden="true" />Postulación pendiente{postulacionPendiente.anonimo ? ' · Anónima' : ''}</p>
      <Button variant="secondary" disabled={enviando} onClick={cancelar}>{enviando ? 'Cancelando…' : 'Cancelar postulación'}</Button>
    </> : <>
      {motivo && <p className="project-application__reason" id={`motivo-${perfil.id}`}>{motivo}</p>}
      <label className="project-application__anonymous">
        <span className="project-application__checkbox">
          <Checkbox className="ui-checkbox--rounded" checked={anonimo} disabled={enviando || !!motivo} onChange={event => setAnonimo(event.target.checked)} />
          <Check size={16} aria-hidden="true" />
        </span>
        Postularme como anónimo
      </label>
      <p className="project-application__help">{anonimo
        ? 'Tu identidad se reserva hasta que el colectivo acepte tu postulación.'
        : 'El colectivo podrá ver tu nombre, apellido y usuario. Tus datos de contacto no se muestran en la postulación.'}</p>
      <Button type="button" disabled={enviando || !!motivo} aria-describedby={motivo ? `motivo-${perfil.id}` : undefined}
        aria-label={`Postularme a ${perfil.descripcion}`} onClick={postularse}>
        {enviando ? 'Enviando postulación…' : 'Postularme'}
      </Button>
    </>}
  </div>;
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
    <header className="project-section-heading">
      <span className="project-detail-symbol"><Users size={21} aria-hidden="true" /></span>
      <div><h2 id="equipo-titulo" tabIndex={-1} ref={tituloRef}>Equipo del proyecto</h2>
        <p>{colaboradores.length} {colaboradores.length === 1 ? 'persona participa' : 'personas participan'} en este proyecto.</p></div>
    </header>
    {mensaje && <p role="status">{mensaje}</p>}
    {colaboradores.length === 0 ? <p>Este proyecto todavía no tiene colaboradores.</p> : <ul className="project-team__list">
      {colaboradores.map(colaborador => <li key={colaborador.id} className="project-team__member">
        <div className="project-team__member-header">
          <h3><UserRound size={18} aria-hidden="true" />{colaborador.nombre}</h3>
          {seleccionado?.id !== colaborador.id && <Button variant="danger" disabled={enviando}
            aria-label={`Dar de baja a ${colaborador.nombre}`} onClick={event => {
              botonRef.current = event.currentTarget;
              setSeleccionado(colaborador); setError(''); setMensaje('');
            }}><LogOut size={16} aria-hidden="true" />Dar de baja</Button>}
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

  return <section className="panel project-withdrawal" aria-labelledby="participacion-titulo" aria-busy={enviando}>
    <header className="project-section-heading">
      <span className="project-detail-symbol"><BriefcaseBusiness size={21} aria-hidden="true" /></span>
      <div><h2 id="participacion-titulo">Tu participación</h2><p>Administrá tu permanencia en el equipo del proyecto.</p></div>
    </header>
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
    </> : <div className="project-management-row">
      <div><h3>Dejar el equipo</h3><p>Si ya no podés continuar, podés darte de baja del proyecto.</p></div>
      <Button ref={botonRef} variant="danger" onClick={() => setConfirmando(true)}><LogOut size={17} aria-hidden="true" />Darse de baja</Button>
    </div>}
  </section>;
}
