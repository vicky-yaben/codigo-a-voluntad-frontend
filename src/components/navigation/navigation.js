import { House, HeartHandshake, Info } from 'lucide-react'

// Add entries with roles: ['collaborator'], ['collective'] or ['admin']
// when their screens exist. Role filtering only    controls navigation visibility.
export const navigationItems = [
  {
    id: 'home',
    label: 'Inicio',
    to: '/#inicio',
    type: 'section',
    icon: House,
    roles: ['guest']
  },
  {
    id: 'features',
    label: 'Cómo participar',
    to: '/#caracteristicas',
    type: 'section',
    icon: HeartHandshake,
    roles: ['guest']
  },
  {
    id: 'about',
    label: 'Sobre la plataforma',
    to: '/#sobre-la-plataforma',
    type: 'section',
    icon: Info,
    roles: ['guest']
  },
  // {
  //   id: 'projects',
  //   label: 'Proyectos',
  //   to: '/proyectos',
  //   type: 'page',
  //   icon: FolderKanban,
  //   roles: ['guest', 'collaborator', 'collective'],
  // },
]
