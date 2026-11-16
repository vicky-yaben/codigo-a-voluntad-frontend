import Sidebar from './Sidebar'
import { Link, useLocation } from 'react-router'
import './AppHeader.css'

const logoUrl = 'https://cdn.discordapp.com/attachments/1488965558933393602/1568637637164535950/logo-codigo-a-voluntad.png?ex=6af08b24&is=6aef39a4&hm=a8e20335afa537b35951afea54c35a7e77ef492eef596ae5815fa04abec873a4&'

const Brand = () => {
  return (
    <Link
      className="app-brand"
      to="/#inicio"
      aria-label="Código a Voluntad, inicio"
    >
      <img src={logoUrl} alt="Código a Voluntad" />
    </Link>
  )
}

const collaboratorRoutes = [
  '/inicioColaborador',
  '/proyectos',
  '/filtrar-proyectos',
  '/mis-postulaciones',
  '/notificaciones',
  '/mis-proyectos',
  '/habilidades',
]

export default function AppHeader({ role, items }) {
  const { pathname } = useLocation()
  const activeRole =
    role ??
    (pathname.startsWith('/inicioColectivo')
      ? 'collective'
      : collaboratorRoutes.some(route => pathname.startsWith(route))
        ? 'collaborator'
        : 'guest')

  return (
    <header className="app-header">
      <div className="app-header__inner">
        <div className="app-header__start">
          <Sidebar role={activeRole} items={items} brand={<Brand />} />
          <Brand />
        </div>
        {/* {role === 'guest' && <Link className="app-header__login" to="/login">
          Iniciar sesión
        </Link>} */}
        {activeRole === 'guest' && pathname === '/' && (<Link className="app-header__login" to="/login">
            Iniciar sesión
          </Link>)}
      </div>
    </header>
  )
}
