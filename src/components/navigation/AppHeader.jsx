import Button from '../ui/Button';
import Sidebar from './Sidebar'
import DevelopmentRoleSelector from './DevelopmentRoleSelector'
import { getHomePath, useSession } from '../../context/SessionContext'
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
  const { role } = useSession();
  const mostrarLogin = role === 'guest' && pathname !== '/elegir-rol';

  return (
    <header className="app-header">
      <div className="app-header__inner">
        <div className="app-header__start">
          <Sidebar role={role} items={items} brand={<Brand />} />
          <Brand />
        </div>

        <div className="app-header__actions">
          {import.meta.env.DEV && <DevelopmentRoleSelector />}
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
