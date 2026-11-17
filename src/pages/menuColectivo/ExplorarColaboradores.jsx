import { useEffect, useRef, useState } from 'react';
import { UsersRound } from 'lucide-react';
import { useSession, obtenerIniciales } from '../../context/SessionContext';
import { proyectosService } from '../../services/proyectosService';
import { colaboradorService } from '../../services/colaboradorService';
import { notificacionesService } from '../../services/notificacionesService';
import PageToolbar from '../../components/navigation/PageToolbar';
import Button from '../../components/ui/Button';
import Select from '../../components/ui/Select';
import SearchBar from '../../components/ui/SearchBar';
import AppSnackbar from '../../components/ui/AppSnackbar';
import './ExplorarColaboradores.css';

export default function ExplorarColaboradores() {
  const { user, manejarErrorSesion } = useSession();
  const [proyectos, setProyectos] = useState(null);
  const [error, setError] = useState('');
  const [intento, setIntento] = useState(0);
  const [seleccion, setSeleccion] = useState('');
  const [busqueda, setBusqueda] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    async function cargar() {
      setError('');
      try {
        const datos = await proyectosService.obtenerPropios(user, { signal: controller.signal });
        if (!controller.signal.aborted) setProyectos(datos);
      } catch (error) {
        if (!controller.signal.aborted) { manejarErrorSesion(error); setError(error.message); }
      }
    }
    cargar();
    return () => controller.abort();
  }, [user, manejarErrorSesion, intento]);

  const proyecto = proyectos?.find(item => item.idProyecto === seleccion);

  return <div className="app-page colaboradores-page">
    <PageToolbar><li aria-current="page">Colaboradores</li></PageToolbar>
    <main className="main-content">
      <header className="page-header">
        <h1>Encontrá talento para tu causa</h1>
        <p>Conectá con personas que pueden aportar a tus proyectos.</p>
      </header>
      <section className="panel colaboradores-filtros" aria-label="Buscar y filtrar colaboradores">
        <SearchBar id="buscar-colaboradores" label="Buscar colaboradores por usuario o habilidades"
          placeholder="Buscar por usuario, descripción o habilidades" value={busqueda}
          onChange={event => setBusqueda(event.target.value)} />
        <div className="form-field colaboradores-proyecto">
          <label htmlFor="proyecto-colaboradores">Compatibles con un proyecto</label>
          <Select id="proyecto-colaboradores" value={seleccion} disabled={!proyectos}
            onChange={event => setSeleccion(event.target.value)}>
            <option value="">Todos los colaboradores</option>
            {proyectos?.map(item => <option key={item.idProyecto} value={item.idProyecto}>{item.titulo}</option>)}
          </Select>
        </div>
        {!proyectos && !error && <p role="status">Cargando tus proyectos…</p>}
        {error && <div>
          <AppSnackbar severity="error">{error}</AppSnackbar>
          <Button variant="secondary" onClick={() => setIntento(actual => actual + 1)}>Reintentar cargar proyectos</Button>
        </div>}
        {proyectos?.length === 0 && <p className="colaboradores-nota">Cuando crees un proyecto, podrás buscar personas compatibles con sus perfiles.</p>}
        {proyecto && <p className="colaboradores-nota">Personas compatibles con al menos un perfil de {proyecto.titulo} y que aceptan recibir invitaciones.</p>}
        {!proyecto && <p className="colaboradores-nota">Seleccioná un proyecto para invitar colaboradores.</p>}
      </section>
      <ResultadosColaboradores key={seleccion} proyecto={proyecto} busqueda={busqueda} />
    </main>
  </div>;
}

function ResultadosColaboradores({ proyecto, busqueda }) {
  const { manejarErrorSesion } = useSession();
  const [personas, setPersonas] = useState(null);
  const [error, setError] = useState('');
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    async function cargar() {
      setError('');
      try {
        const opciones = { signal: controller.signal };
        const datos = proyecto
          ? await colaboradorService.obtenerCompatiblesConProyecto(proyecto, opciones)
          : await colaboradorService.obtenerTodos(opciones);
        if (!controller.signal.aborted) setPersonas(datos);
      } catch (error) {
        if (!controller.signal.aborted) { manejarErrorSesion(error); setError(error.message); }
      }
    }
    cargar();
    return () => controller.abort();
  }, [proyecto, manejarErrorSesion, intento]);

  const texto = busqueda.trim().toLocaleLowerCase('es');
  const resultados = personas?.filter(persona => [persona.usuario, persona.descripcion,
    ...(persona.habilidades ?? []).map(habilidad => habilidad.titulo)
  ].some(valor => valor?.toLocaleLowerCase('es').includes(texto))) ?? [];

  return <section aria-labelledby="resultados-colaboradores" aria-busy={!personas && !error}>
    <h2 id="resultados-colaboradores" className="sr-only">Resultados de búsqueda de colaboradores</h2>
    <p className="colaboradores-contador" role="status">{personas ? `${resultados.length} ${resultados.length === 1 ? 'colaborador encontrado' : 'colaboradores encontrados'}` : error ? '' : 'Buscando colaboradores…'}</p>
    {error && <div className="colaboradores-error">
      <AppSnackbar severity="error">{error}</AppSnackbar>
      <Button variant="secondary" onClick={() => setIntento(actual => actual + 1)}>Reintentar búsqueda</Button>
    </div>}
    {personas && resultados.length === 0 && <p>No encontramos colaboradores para esta búsqueda.</p>}
    <div className="projects-grid">
      {resultados.map(persona => <article key={persona.idColaborador} className="panel project-card colaboradores-card">
        <header className="colaboradores-card__header">
          <span className="colaboradores-avatar" aria-hidden="true">{obtenerIniciales(persona.usuario)}</span>
          <h3 className="project-title">{persona.usuario}</h3>
          <UsersRound size={20} aria-hidden="true" />
        </header>
        <p className="colaboradores-descripcion">{persona.descripcion || 'Esta persona todavía no agregó una descripción.'}</p>
        <ul className="project-tags" aria-label="Habilidades">
          {persona.habilidades?.map(habilidad => <li key={habilidad.codigoHabilidad}>{habilidad.titulo}</li>)}
        </ul>
        {persona.perfilesCompatibles && <div className="project-card-footer colaboradores-compatibilidad">
          <p>Perfiles compatibles: {persona.perfilesCompatibles.join(' · ')}</p>
        </div>}
        <InvitarColaborador persona={persona} proyecto={proyecto} />
      </article>)}
    </div>
  </section>;
}

function InvitarColaborador({ persona, proyecto }) {
  const { manejarErrorSesion } = useSession();
  const [perfilId, setPerfilId] = useState(persona.idsPerfilesCompatibles?.[0] ?? '');
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const [error, setError] = useState('');
  const enCurso = useRef(false);
  const perfiles = proyecto?.perfilesRequeridos.filter(perfil => persona.idsPerfilesCompatibles?.includes(perfil.id)) ?? [];

  async function invitar() {
    if (!proyecto || !perfilId || enCurso.current || enviado) return;
    enCurso.current = true;
    setEnviando(true);
    setError('');
    try {
      await notificacionesService.enviarInvitacion(proyecto.idProyecto, perfilId, { idColaborador: persona.idColaborador });
      setEnviado(true);
    } catch (error) {
      manejarErrorSesion(error);
      setError(error.message);
    } finally {
      enCurso.current = false;
      setEnviando(false);
    }
  }

  return <div className="colaboradores-invitacion">
    {perfiles.length > 1 && <div className="form-field">
      <label htmlFor={`perfil-invitacion-${persona.idColaborador}`}>Perfil para invitar</label>
      <Select id={`perfil-invitacion-${persona.idColaborador}`} value={perfilId} disabled={enviando || enviado}
        onChange={event => setPerfilId(event.target.value)}>
        {perfiles.map(perfil => <option key={perfil.id} value={perfil.id}>{perfil.descripcion}</option>)}
      </Select>
    </div>}
    {error && <AppSnackbar severity="error" onClose={() => setError('')}>{error}</AppSnackbar>}
    <div className="colaboradores-invitacion__accion">
      <Button onClick={invitar} disabled={!proyecto || !perfilId || enviando || enviado}
        aria-label={enviado ? `Invitación enviada a ${persona.usuario}` : `Invitar a ${persona.usuario}`}
        title={!proyecto ? 'Seleccioná un proyecto para invitar' : undefined}>
        {enviando ? 'Enviando…' : enviado ? 'Invitación enviada' : 'Invitar'}
      </Button>
    </div>
    {enviado && <AppSnackbar severity="success">Invitación enviada a {persona.usuario}.</AppSnackbar>}
  </div>;
}
