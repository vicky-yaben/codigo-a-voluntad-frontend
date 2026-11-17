import Button from '../ui/Button';
import Sidebar from './Sidebar'
import { getHomePath, useDatosCuenta, useSession } from '../../context/SessionContext'
import { Bell } from 'lucide-react';
import './AppHeader.css'
import { Link, useLocation } from 'react-router';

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
  const { user, role, status } = useSession();
  const mostrarLogin = !user && status !== 'loading' && pathname !== '/elegir-rol' && pathname !== '/login';


  return (
    <header className="app-header">
      <div className="app-header__inner">
        <div className="app-header__start">
          <Sidebar role={status === 'loading' ? 'pending' : role} items={items} brand={<Brand />} />
          <Brand />
        </div>

        <div className="app-header__actions">
          {user && <AccionesCuenta key={pathname} />}
          {mostrarLogin && (
            <Button className="app-header__login" to="/login">
              Iniciar sesión
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}

function AccionesCuenta() {
  const { user, role } = useSession();
  const cuenta = useDatosCuenta();
  const { pathname } = useLocation();
  return <>
    <Button variant="icon" to="/notificaciones" className="btn-notification"
      aria-current={pathname === '/notificaciones' ? 'page' : undefined}
      aria-label={cuenta.sinLeer > 0 ? `Notificaciones, ${cuenta.sinLeer} sin leer` : 'Notificaciones'}>
      <Bell size={18} aria-hidden="true" />
      {cuenta.sinLeer > 0 && <span className="badge-count" aria-hidden="true">{cuenta.sinLeer}</span>}
    </Button>
    <Button variant="ghost" to={getHomePath(role)} aria-label="Ver mi perfil">
      <span className="avatar">{cuenta.iniciales || user.usuario.slice(0, 2).toUpperCase()}</span>
    </Button>
  </>;
}
