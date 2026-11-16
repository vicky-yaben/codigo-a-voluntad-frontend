import { createContext, useContext } from 'react'

export const SessionContext = createContext(null)

export const developmentRoles = {
  guest: 'Visitante',
  collaborator: 'Colaborador',
  collective: 'Colectivo',
}

export function getHomePath(role) {
  if (role === 'collaborator') return '/inicio-colaborador'
  if (role === 'collective') return '/inicio-colectivo'
  return '/'
}

export function useSession() {
  const session = useContext(SessionContext)
  if (!session) throw new Error('useSession requiere SessionProvider')
  return session
}
