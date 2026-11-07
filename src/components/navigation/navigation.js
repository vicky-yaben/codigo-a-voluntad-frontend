import { House, HeartHandshake, Info } from 'lucide-react'

// Add entries with roles: ['collaborator'], ['collective'] or ['admin']
// when their screens exist. Role filtering only controls navigation visibility.
export const navigationItems = [
  { id: 'home', label: 'Inicio', href: '/#inicio', icon: House, roles: ['guest'] },
  { id: 'features', label: 'Cómo participar', href: '/#caracteristicas', icon: HeartHandshake, roles: ['guest'] },
  { id: 'about', label: 'Sobre la plataforma', href: '/#sobre-la-plataforma', icon: Info, roles: ['guest'] },
]
