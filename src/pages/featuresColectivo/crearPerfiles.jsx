import AppSnackbar from '../../components/ui/AppSnackbar';
import { useState } from 'react';
import { Link, Navigate, useNavigate, useOutletContext } from 'react-router';
import PageToolbar from '../../components/navigation/PageToolbar';
import Button from '../../components/ui/Button';
import { useDatosCuenta, useSession } from '../../context/SessionContext';
import { proyectosService } from '../../services/proyectosService';
import { datosProyecto } from '../../utils/formularioProyecto';
import PerfilesProyecto from './PerfilesProyecto';

export default function ArmarEquipo() {
  const navigate = useNavigate();
  const cuenta = useDatosCuenta();
  const { manejarErrorSesion } = useSession();
  const { proyecto, perfiles, setPerfiles, pasoCompleto } = useOutletContext();
  const [pendiente, setPendiente] = useState(false);
  const [error, setError] = useState('');
  const [editandoPerfil, setEditandoPerfil] = useState(false);

  async function publicar() {
    if (pendiente || !perfiles.length) return;
    setError('');
    setPendiente(true);
    try {
      await proyectosService.crear(datosProyecto(proyecto, perfiles));
      navigate('/mis-proyectos');
    } catch (error) { manejarErrorSesion(error); setError(error.message); }
    finally { setPendiente(false); }
  }

  if (!pasoCompleto) return <Navigate to="/crear-proyecto" replace />;
  return <div className="dashboard-layout"><div className="app-page crear-perfiles-container">
    <PageToolbar initials={cuenta.iniciales} notificationsTo="/notificaciones" profileLabel="Menú de organización">
      <li><Link to="/mis-proyectos">Mis proyectos</Link></li><li><Link to="/crear-proyecto">Crear proyecto</Link></li><li aria-current="page">Perfiles</li>
    </PageToolbar>
    <main className="main-content">
      <header className="page-header"><h1>Armá el equipo ideal</h1><p>Paso 2 de 2 · Agregá al menos un perfil con una habilidad requerida.</p></header>
      {cuenta.error && <p className="form-error" role="alert">{cuenta.error}</p>}
      <PerfilesProyecto perfiles={perfiles} onChange={setPerfiles} pendiente={pendiente} setPendiente={setPendiente} onEditingChange={setEditandoPerfil} />
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="form-actions form-actions--end">
        <Button variant="secondary" disabled={pendiente} onClick={() => navigate('/crear-proyecto')}>Volver al paso 1</Button>
        <Button disabled={pendiente || editandoPerfil || !perfiles.length} onClick={publicar}>{pendiente ? 'Publicando…' : 'Publicar proyecto'}</Button>
      </div>
    </main>
  </div></div>;
}
