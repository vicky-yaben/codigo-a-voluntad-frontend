import { proyectosService } from '../../services/proyectosService';
import { colectivoService } from '../../services/colectivoService';
import AppSnackbar from '../../components/ui/AppSnackbar';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { ArrowUpRight, Check, Plus, X } from 'lucide-react';
import { useSession } from '../../context/SessionContext';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import './LogrosProyecto.css';


function enlaceWeb(valor) {
  try {
    const url = new URL(valor);
    return ['http:', 'https:'].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}

export default function LogrosProyecto() {
  const { projectId } = useParams();
  return <AvanceProyecto key={projectId} projectId={projectId} />;
}

function AvanceProyecto({ projectId }) {
  const { role, user, manejarErrorSesion } = useSession();
  const collectiveId = role === 'collective' ? user.profileId : null;
  const demo = import.meta.env.DEV && projectId === 'demo-colectivo';
  const [proyecto, setProyecto] = useState(() => demo ? {
    titulo: 'Red de alimentos',
    codigoFuente: 'https://github.com/ddsw-man/ddsw-martes-2c2026-frontend-group-3',
    logros: [
      { logroId: 'demo-1', descripcion: 'Relevamiento de necesidades', completado: true },
      { logroId: 'demo-2', descripcion: 'Diseño validado con la comunidad', completado: true },
      { logroId: 'demo-3', descripcion: 'Primera versión publicada', completado: true },
      { logroId: 'demo-4', descripcion: 'Validar el sistema con las personas usuarias', completado: false },
    ],
  } : null);
  const [cargando, setCargando] = useState(!demo);
  const [errorCarga, setErrorCarga] = useState('');
  const [intento, setIntento] = useState(0);
  const [propietario, setPropietario] = useState(null);
  const [errorPropietario, setErrorPropietario] = useState('');
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [mensaje, setMensaje] = useState('');
  const [actualizando, setActualizando] = useState(false);
  const [errorActualizacion, setErrorActualizacion] = useState('');

  const puedeAgregar = demo || (role === 'collective' && Boolean(collectiveId) && propietario === collectiveId);

  useEffect(() => {
    if (demo) return;
    const controller = new AbortController();
    async function cargar() {
      setCargando(true);
      setErrorCarga('');
      try {
        const datos = await proyectosService.obtenerPorId(projectId, { signal: controller.signal });
        if (!controller.signal.aborted) setProyecto(datos);
      } catch (error) {
        if (!controller.signal.aborted) { manejarErrorSesion(error); setErrorCarga(error.message || 'No pudimos conectar con el servidor.'); }
      } finally {
        if (!controller.signal.aborted) setCargando(false);
      }
    }
    cargar();
    return () => controller.abort();
  }, [projectId, intento, demo, manejarErrorSesion]);

  useEffect(() => {
    if (demo || role !== 'collective' || !collectiveId) return;
    const controller = new AbortController();
    async function comprobarPropiedad() {
      setPropietario(null);
      setErrorPropietario('');
      try {
        const colectivo = await colectivoService.obtenerPorId(collectiveId, { signal: controller.signal });
        if (!controller.signal.aborted && colectivo.proyectos.some(item => item.idProyecto === projectId)) {
          setPropietario(collectiveId);
        }
      } catch (error) {
        if (!controller.signal.aborted) { manejarErrorSesion(error); setErrorPropietario(error.message || 'No pudimos comprobar si administrás este proyecto.'); }
      }
    }
    comprobarPropiedad();
    return () => controller.abort();
  }, [collectiveId, role, projectId, intento, demo, manejarErrorSesion]);

  const logros = proyecto?.logros ?? [];
  const completados = logros.filter(logro => logro.completado).length;
  const porcentaje = logros.length ? Math.round(completados / logros.length * 100) : 0;
  const repositorio = enlaceWeb(proyecto?.codigoFuente);
  const sistema = enlaceWeb(proyecto?.linkSistema);

  function agregarLogro(logro) {
    setProyecto(actual => ({ ...actual, logros: [...(actual.logros ?? []), logro] }));
    setMostrarFormulario(false);
    setMensaje(demo ? 'Logro agregado a la demostración. Se pierde al recargar.' : 'Logro agregado correctamente.');
  }

  async function actualizarLogro(logro) {
    setMensaje('');
    setErrorActualizacion('');
    setActualizando(true);
    try {
      const datos = { descripcion: logro.descripcion, completado: !logro.completado };
      const actualizado = demo ? { ...logro, ...datos } : await proyectosService.actualizarLogro(projectId, logro.logroId, datos);
      setProyecto(actual => ({ ...actual, logros: actual.logros.map(item => item.logroId === logro.logroId ? actualizado : item) }));
      setMensaje(demo ? 'Logro actualizado en la demostración.' : 'Logro actualizado correctamente.');
    } catch (error) { manejarErrorSesion(error); setErrorActualizacion(error.message); }
    finally { setActualizando(false); }
  }

  return (
    <main className="app-page logros-page">
      <div className="main-content">
        <header className="page-header">
          <h1>Cada logro cuenta</h1>
          <p>{proyecto ? `${proyecto.titulo} · Avance del proyecto` : 'Avance del proyecto'}</p>
          {demo && <p>Demostración: colectivo Red Solidaria, dueño del proyecto. Los cambios no se guardan en el servidor.</p>}
        </header>
        {cargando || errorCarga ? (
          <section className="panel logros-estado" aria-busy={cargando}>
            {cargando ? <p role="status">Cargando avance del proyecto…</p> : <>
              <AppSnackbar severity="error">{errorCarga}</AppSnackbar>
              <Button onClick={() => setIntento(actual => actual + 1)}>Reintentar</Button>
            </>}
          </section>
        ) : <>
          <section className="panel logros-resumen" aria-labelledby="logros-avance">
            <div className="logros-resumen__encabezado">
              <strong className="logros-porcentaje">{porcentaje}%</strong>
              <h2 id="logros-avance">completado</h2>
            </div>
            <p>{completados} de {logros.length} logros completados</p>
            <progress className="logros-progreso" value={porcentaje} max="100" aria-label="Porcentaje de concreción del proyecto">{porcentaje}%</progress>
          </section>
          <section className="logros-recorrido" aria-labelledby="logros-titulo">
            <h2 id="logros-titulo">El camino recorrido</h2>
            <div className="logros-columnas">
              <div>
                {logros.length ? <ul className="logros-lista">
                  {logros.map(logro => <li key={logro.logroId} className="panel logros-item">
                    {logro.completado
                      ? <Check className="logros-icono--completado" size={20} aria-hidden="true" />
                      : <X className="logros-icono--pendiente" size={20} aria-hidden="true" />}
                    <span className="sr-only">{logro.completado ? 'Completado: ' : 'Pendiente: '}</span>
                    <span>{logro.descripcion}</span>
                    {puedeAgregar && <Button variant="ghost" disabled={actualizando} onClick={() => actualizarLogro(logro)}>
                      {logro.completado ? 'Marcar pendiente' : 'Completar'}<span className="sr-only">: {logro.descripcion}</span>
                    </Button>}
                  </li>)}
                </ul> : <p className="panel logros-vacio">Este proyecto todavía no tiene logros cargados.</p>}
              </div>
              <aside className="logros-recursos" aria-label="Enlaces y acciones del proyecto">
                {[
                  { href: repositorio, texto: 'Repositorio público', pendiente: 'Repositorio público: enlace no disponible' },
                  { href: sistema, texto: 'Ver sistema en funcionamiento', pendiente: 'Sistema en funcionamiento: enlace no disponible' },
                ].map(({ href, texto, pendiente }) => href
                  ? <a key={texto} className="panel logros-enlace" href={href} target="_blank" rel="noopener noreferrer">
                    <ArrowUpRight size={17} aria-hidden="true" />{texto}<span className="sr-only"> (abre en una pestaña nueva)</span>
                  </a>
                  : <p key={texto} className="panel logros-enlace logros-enlace--pendiente">{pendiente}</p>)}
                {puedeAgregar && <Button className="logros-agregar" aria-expanded={mostrarFormulario}
                  aria-controls="agregar-logro" onClick={() => { setMostrarFormulario(actual => !actual); setMensaje(''); }}>
                  <Plus size={18} aria-hidden="true" /> Agregar logro
                </Button>}
                {puedeAgregar && mostrarFormulario && <CrearLogro key={collectiveId} projectId={projectId} demo={demo}
                  onGuardar={agregarLogro} onCancelar={() => setMostrarFormulario(false)} />}
                {role === 'collective' && errorPropietario && <div>
                  <AppSnackbar severity="error">{errorPropietario}</AppSnackbar>
                  <Button variant="ghost" onClick={() => setIntento(actual => actual + 1)}>Reintentar</Button>
                </div>}
              </aside>
            </div>
          </section>
        </>}
        {errorActualizacion && <AppSnackbar severity="error" onClose={() => setErrorActualizacion('')}>{errorActualizacion}</AppSnackbar>}
        {mensaje && <AppSnackbar severity="success" onClose={() => setMensaje('')}>{mensaje}</AppSnackbar>}
      </div>
    </main>
  );
}

function CrearLogro({ projectId, onGuardar, onCancelar, demo }) {
  const { manejarErrorSesion } = useSession();
  const [descripcion, setDescripcion] = useState('');
  const [estado, setEstado] = useState('pendiente');
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState('');

  async function guardar(event) {
    event.preventDefault();
    setError('');
    if (!descripcion.trim()) {
      setError('Ingresá una descripción para el logro.');
      return;
    }
    if (demo) {
      onGuardar({ logroId: crypto.randomUUID(), descripcion: descripcion.trim(), completado: estado === 'completado' });
      return;
    }
    setGuardando(true);
    try {
      const logro = await proyectosService.crearLogro(projectId, { descripcion: descripcion.trim(), completado: estado === 'completado' });
      onGuardar(logro);
    } catch (error) {
      manejarErrorSesion(error);
      setError(error.message || 'No pudimos conectar con el servidor.');
    } finally {
      setGuardando(false);
    }
  }

  return <form id="agregar-logro" className="panel logros-formulario" onSubmit={guardar}
    aria-labelledby="nuevo-logro-titulo" aria-busy={guardando}>
    <h3 id="nuevo-logro-titulo">Agregar logro</h3>
    <div className="form-field">
      <label htmlFor="logro-descripcion">Descripción *</label>
      <Input id="logro-descripcion" name="descripcion" autoFocus required disabled={guardando}
        value={descripcion} onChange={event => setDescripcion(event.target.value)} />
    </div>
    <div className="form-field">
      <label htmlFor="logro-estado">Estado del logro *</label>
      <Select id="logro-estado" name="estado" required disabled={guardando} value={estado}
        onChange={event => setEstado(event.target.value)}>
        <option value="pendiente">Pendiente</option>
        <option value="completado">Completado</option>
      </Select>
    </div>
    <p className="logros-nota">Los campos con * son obligatorios.</p>
    {error && <AppSnackbar severity="error" onClose={() => setError('')}>{error}</AppSnackbar>}
    <div className="logros-formulario__acciones">
      <Button type="submit" disabled={guardando}>{guardando ? 'Guardando…' : 'Guardar logro'}</Button>
      <Button variant="secondary" disabled={guardando} onClick={onCancelar}>Cancelar</Button>
    </div>
  </form>;
}
