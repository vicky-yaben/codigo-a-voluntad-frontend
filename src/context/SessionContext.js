import { createContext, useContext } from 'react'

export const SessionContext = createContext(null)

const sessionRoles = {
  colaborador: 'collaborator',
  colectivo: 'collective',
}

export function getSessionRole(user) {
  return user ? sessionRoles[user.role] : 'guest'
}

export function getHomePath(role) {
  if (role === 'collaborator') return '/inicio-colaborador'
  if (role === 'collective') return '/inicio-colectivo'
  return '/'
}

export function getProfileEditPath(user) {
  if (!user) return '/login'
  const recurso = user.role === 'colaborador' ? 'colaboradores' : 'colectivos'
  return `/${recurso}/${encodeURIComponent(user.profileId)}/editar`
}

export function useSession() {
  const session = useContext(SessionContext)
  if (!session) throw new Error('useSession requiere SessionProvider')
  return session
}
