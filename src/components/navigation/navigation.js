import {
  House,
  HeartHandshake,
  Info,
  Compass,
  FolderKanban,
  UsersRound,
  ClipboardList,
  Bell,
  SlidersHorizontal,
} from 'lucide-react'
import { matchPath } from 'react-router'

const rolePaths = {
  collective: ['/inicio-colectivo', '/colectivos/:id/editar'],
  collaborator: [
    '/inicio-colaborador',
    '/proyectos',
    '/filtrar-proyectos',
    '/mis-postulaciones',
    '/notificaciones',
    '/mis-proyectos',
    '/habilidades',
    '/colaboradores/:id/editar',
  ],
}

export function getNavigationRole(pathname) {
  for (const [role, paths] of Object.entries(rolePaths)) {
    if (paths.some(path => matchPath({ path, end: false }, pathname))) return role
  }

  return 'guest'
}

// Add entries with roles: ['collaborator'], ['collective'] or ['admin']
// when their screens exist. Role filtering only controls navigation visibility.
export const navigationItems = [
  {
    id: 'home',
    label: 'Inicio',
    to: '/#inicio',
    type: 'section',
    icon: House,
    roles: ['guest'],
  },
  {
    id: 'features',
    label: 'Cómo participar',
    to: '/#caracteristicas',
    type: 'section',
    icon: HeartHandshake,
    roles: ['guest'],
  },
  {
    id: 'about',
    label: 'Sobre la plataforma',
    to: '/#sobre-la-plataforma',
    type: 'section',
    icon: Info,
    roles: ['guest'],
  },
  // Opciones de Colaborador y Colectivo / Organización
  {
    id: 'explore-projects',
    label: 'Explorar proyectos',
    to: '/proyectos',
    type: 'page',
    icon: Compass,
    roles: ['collaborator'],
  },
  {
    id: 'my-projects',
    label: 'Mis proyectos',
    to: '/mis-proyectos',
    type: 'page',
    icon: FolderKanban,
    roles: ['collaborator', 'collective'],
  },
  {
    id: 'my-applications',
    label: 'Mis Postulaciones',
    to: '/mis-postulaciones',
    type: 'page',
    icon: ClipboardList,
    roles: ['collaborator'],
  },
  {
    id: 'collaborators',
    label: 'Colaboradores',
    to: '/colaboradores',
    type: 'page',
    icon: UsersRound,
    roles: ['collective'],
  },
  {
    id: 'applications',
    label: 'Postulaciones',
    to: '/postulaciones',
    type: 'page',
    icon: ClipboardList,
    roles: ['collective'],
  },
  {
    id: 'notifications',
    label: 'Notificaciones',
    to: '/notificaciones',
    type: 'page',
    icon: Bell,
    roles: ['collaborator', 'collective'],
  },
  {
    id: 'edit-skills',
    label: 'Editar habilidades',
    to: '/habilidades',
    type: 'page',
    icon: SlidersHorizontal,
    roles: ['collaborator'],
  },
]
