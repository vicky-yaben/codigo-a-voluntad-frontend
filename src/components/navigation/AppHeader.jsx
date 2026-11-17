import AppSnackbar from '../ui/AppSnackbar';
import Button from '../ui/Button';
import Sidebar from './Sidebar'
import { useState } from 'react'
import { getHomePath, useSession } from '../../context/SessionContext'
import './AppHeader.css'
import { Link, useLocation, useNavigate } from 'react-router';

const logoUrl = 'https://cdn.discordapp.com/attachments/1488965558933393602/1568637637164535950/logo-codigo-a-voluntad.png?ex=6af08b24&is=6aef39a4&hm=a8e20335afa537b35951afea54c35a7e77ef492eef596ae5815fa04abec873a4&'

const Brand = () => {
  const { role } = useSession();
  return (
    <Link
      className="app-brand"
      to={role === 'guest' ? '/#inicio' : getHomePath(role)}
      aria-label="Código a Voluntad, inicio"
    >
      <img src={logoUrl} alt="Código a Voluntad" />
    </Link>
  )
}
export default function AppHeader({ items }) {
  const { pathname } = useLocation();
  const { user, role, status, cerrarSesion } = useSession();
  const navigate = useNavigate();
  const [errorSalida, setErrorSalida] = useState('');
  const mostrarLogin = !user && status !== 'loading' && pathname !== '/elegir-rol' && pathname !== '/login';

  async function salir() {
    setErrorSalida('');
    try {
      await cerrarSesion(() => navigate('/', {
        replace: true,
        flushSync: true,
        state: { feedback: { severity: 'success', message: 'Cerraste sesión correctamente.' } },
      }));
    } catch (error) {
      setErrorSalida(error.message);
    }
  }

  return (
    <header className="app-header">
      <div className="app-header__inner">
        <div className="app-header__start">
          <Sidebar role={status === 'loading' ? 'pending' : role} items={items} brand={<Brand />} />
          <Brand />
        </div>

        <div className="app-header__actions">
          {mostrarLogin && (
            <Button className="app-header__login" to="/login">
              Iniciar sesión
            </Button>
          )}
          {user && <Button variant="secondary" onClick={salir}>Cerrar sesión</Button>}
          {errorSalida && <AppSnackbar severity="error" onClose={() => setErrorSalida('')}>{errorSalida}</AppSnackbar>}
        </div>
      </div>
    </header>
  );
}
