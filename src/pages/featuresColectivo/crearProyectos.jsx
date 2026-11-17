import { Link, useNavigate, useOutletContext } from 'react-router';
import PageToolbar from '../../components/navigation/PageToolbar';
import { useDatosCuenta } from '../../context/SessionContext';
import FormularioProyecto from './FormularioProyecto';

export default function CrearProyecto() {
  const navigate = useNavigate();
  const cuenta = useDatosCuenta();
  const { proyecto, setProyecto, setPasoCompleto } = useOutletContext();
  return <div className="dashboard-layout"><div className="app-page crear-proyecto-container">
    <PageToolbar initials={cuenta.iniciales} notificationsTo="/notificaciones" profileLabel="Menú de organización">
      <li><Link to="/mis-proyectos">Mis proyectos</Link></li><li aria-current="page">Crear proyecto</li>
    </PageToolbar>
    <main className="main-content">
      <header className="page-header"><h1>Demos forma a una idea</h1><p>Paso 1 de 2 · Información del proyecto</p></header>
      {cuenta.error && <p className="form-error" role="alert">{cuenta.error}</p>}
      <FormularioProyecto proyecto={proyecto} onChange={setProyecto} etiqueta="Continuar a perfiles" onSubmit={event => {
        event.preventDefault();
        setPasoCompleto(true);
        navigate('/crear-proyecto/perfiles');
      }} />
    </main>
  </div></div>;
}
