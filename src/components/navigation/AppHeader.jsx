import Sidebar from './Sidebar'
import './AppHeader.css'

const logoUrl = 'https://cdn.discordapp.com/attachments/1488965558933393602/1568637637164535950/logo-codigo-a-voluntad.png?ex=6af08b24&is=6aef39a4&hm=a8e20335afa537b35951afea54c35a7e77ef492eef596ae5815fa04abec873a4&'

const Brand = () => {
  return (
    <a className="app-brand" href="/#inicio" aria-label="Código a Voluntad, inicio">
      <img src={logoUrl} alt="Código a Voluntad" />
    </a>
  )
}

export default function AppHeader({ role = 'guest', items }) {
  return (
    <header className="app-header">
      <div className="app-header__inner">
        <div className="app-header__start">
          <Sidebar role={role} items={items} brand={<Brand />} />
          <Brand />
        </div>
        {role === 'guest' && <a className="app-header__login" href="/login">Iniciar sesión</a>}
      </div>
    </header>
  )
}
