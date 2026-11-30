import { createContext, useContext, useEffect, useState } from 'react'
import { colaboradorService } from '../services/colaboradorService'
import { colectivoService } from '../services/colectivoService'
import { notificacionesService } from '../services/notificacionesService'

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

export function obtenerIniciales(nombre) {
  return nombre.trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(parte => parte[0])
    .join('')
    .toUpperCase()
}

// Los datos del perfil se consultan por pantalla; no se guardan en SessionContext.
export function useDatosCuenta() {
  const { user, manejarErrorSesion } = useSession()
  const [datos, establecerDatos] = useState(null)
  const [error, establecerError] = useState('')

  useEffect(() => {
    const controlador = new AbortController()
    const opciones = { signal: controlador.signal }

    async function cargarCuenta() {
      try {
        const esColaborador = user.role === 'colaborador'
        const servicio = esColaborador ? colaboradorService : colectivoService
        const [perfil, notificaciones] = await Promise.all([
          servicio.obtenerPorId(user.profileId, opciones),
          esColaborador ? notificacionesService.obtenerPorColaborador(user.profileId, opciones)
            : notificacionesService.obtenerPorColectivo(user.profileId, opciones)
        ])
        if (!controlador.signal.aborted) establecerDatos({ perfil, notificaciones })
      } catch (error) {
        if (!controlador.signal.aborted) {
          manejarErrorSesion(error)
          establecerError(error.message)
        }
      }
    }

    cargarCuenta()
    window.addEventListener('focus', cargarCuenta)
    return () => { controlador.abort(); window.removeEventListener('focus', cargarCuenta) }
  }, [user, manejarErrorSesion])

  const nombre = datos ? datos.perfil.nombre?.trim() || user.usuario : ''
  return {
    perfil: datos?.perfil,
    iniciales: datos ? obtenerIniciales(`${nombre} ${datos.perfil.apellido ?? ''}`) : '',
    sinLeer: datos?.notificaciones.filter(notificacion => !notificacion.leida).length,
    error
  }
}
