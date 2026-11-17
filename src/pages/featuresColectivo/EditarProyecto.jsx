import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { useDatosCuenta, useSession } from '../../context/SessionContext';
import { proyectosService } from '../../services/proyectosService';
import { datosProyecto, fechaParaInput } from '../../utils/formularioProyecto';
import PageToolbar from '../../components/navigation/PageToolbar';
import FormularioProyecto from './FormularioProyecto';
import PerfilesProyecto from './PerfilesProyecto';

export default function EditarProyecto() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const cuenta = useDatosCuenta();
  const { manejarErrorSesion } = useSession();
  const [datos, setDatos] = useState(null);
  const [error, setError] = useState('');
  const [pendiente, setPendiente] = useState(false);
  const [editandoPerfil, setEditandoPerfil] = useState(false);
  const proyecto = datos?.id === projectId ? datos.proyecto : null;

  useEffect(() => {
    const controlador = new AbortController();
    proyectosService.obtenerPorId(projectId, { signal: controlador.signal }).then(proyecto => {
      setDatos({ id: projectId, proyecto: { ...proyecto, descripcion: proyecto.descripcion ?? '', fechaLimiteBusqueda: fechaParaInput(proyecto.fechaLimiteBusqueda) } });
    }).catch(error => {
      if (!controlador.signal.aborted) { manejarErrorSesion(error); setError(error.message); }
    });
    return () => controlador.abort();
  }, [projectId, manejarErrorSesion]);

  async function guardar(event) {
    event.preventDefault();
    setError('');
    setPendiente(true);
    try {
      // El PUT debe conservar los perfiles existentes, incluso tras cambios individuales.
      const actual = await proyectosService.obtenerPorId(projectId);
      await proyectosService.actualizar(projectId, datosProyecto(proyecto, actual.perfilesRequeridos, true));
      navigate(`/proyectos/${encodeURIComponent(projectId)}`);
    } catch (error) { manejarErrorSesion(error); setError(error.message); }
    finally { setPendiente(false); }
  }

  async function actualizarPerfiles() {
    const actual = await proyectosService.obtenerPorId(projectId);
    setDatos(prev => ({ ...prev, proyecto: { ...prev.proyecto, perfilesRequeridos: actual.perfilesRequeridos } }));
  }

  return <div className="dashboard-layout"><div className="app-page crear-perfiles-container">
    <PageToolbar initials={cuenta.iniciales} notificationsTo="/notificaciones" profileLabel="Menú de organización">
      <li><Link to="/mis-proyectos">Mis proyectos</Link></li><li><Link to={`/proyectos/${encodeURIComponent(projectId)}`}>Proyecto</Link></li><li aria-current="page">Editar</li>
    </PageToolbar>
    <main className="main-content">
      <header className="page-header"><h1>Editar proyecto</h1><p>Guardá los datos generales y administrá los perfiles de tu equipo.</p></header>
      {(error || cuenta.error) && <p className="form-error" role="alert">{error || cuenta.error}</p>}
      {!proyecto && !error && <p role="status">Cargando proyecto…</p>}
      {proyecto && <>
        <FormularioProyecto proyecto={proyecto} onChange={proyecto => setDatos({ id: projectId, proyecto })} onSubmit={guardar} pendiente={pendiente} bloqueado={editandoPerfil} etiqueta="Guardar proyecto" />
        <PerfilesProyecto perfiles={proyecto.perfilesRequeridos} projectId={projectId} onChange={actualizarPerfiles} pendiente={pendiente} setPendiente={setPendiente} onEditingChange={setEditandoPerfil} />
      </>}
    </main>
  </div></div>;
}
