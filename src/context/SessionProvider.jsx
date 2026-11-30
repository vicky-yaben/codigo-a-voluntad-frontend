import { useCallback, useEffect, useRef, useState } from 'react'
import { getSessionRole, SessionContext } from './SessionContext'
import { authService } from '../services/authService'

function validarIdentidad(user) {
  if (!user?.id || !user.profileId || typeof user.usuario !== 'string' ||
      !['colaborador', 'colectivo'].includes(user.role)) {
    throw new Error('El servidor devolvió una identidad de sesión no válida.')
  }
  return user
}

export default function SessionProvider({ children }) {
  const [sesion, setSesion] = useState({ user: null, status: 'loading', error: '' })
  const revision = useRef(0)
  const recuperacion = useRef(null)

  const cancelarRecuperacion = useCallback(() => {
    ++revision.current
    recuperacion.current?.abort()
  }, [])

  const recuperarSesion = useCallback(async () => {
    recuperacion.current?.abort()
    const controller = new AbortController()
    recuperacion.current = controller
    const actual = ++revision.current
    setSesion(anterior => ({ ...anterior, status: 'loading', error: '' }))

    try {
      const respuesta = await authService.obtenerSesion({ signal: controller.signal })
      const user = validarIdentidad(respuesta?.user)
      if (actual === revision.current && !controller.signal.aborted) {
        setSesion({ user, status: 'ready', error: '' })
      }
    } catch (error) {
      if (actual !== revision.current || controller.signal.aborted) return
      if (error.status === 401) {
        setSesion({ user: null, status: 'ready', error: '' })
      } else {
        setSesion(anterior => ({ ...anterior, status: 'error', error: error.message }))
      }
    }
  }, [])

  useEffect(() => {
    recuperarSesion()
    return cancelarRecuperacion
  }, [recuperarSesion, cancelarRecuperacion])

  const autenticar = useCallback(async (operacion, datos) => {
    recuperacion.current?.abort()
    const actual = ++revision.current
    const respuesta = await authService[operacion](datos)
    const user = validarIdentidad(respuesta?.user)
    if (actual === revision.current) setSesion({ user, status: 'ready', error: '' })
    return user
  }, [])

  const registrar = useCallback(datos => autenticar('registrar', datos), [autenticar])
  const iniciarSesion = useCallback(datos => autenticar('iniciarSesion', datos), [autenticar])

  const cerrarSesion = useCallback(async alCerrar => {
    recuperacion.current?.abort()
    const actual = ++revision.current
    await authService.cerrarSesion()
    if (actual !== revision.current) return
    // Salir de la ruta privada antes de limpiarla evita que su guardia envíe al login.
    await alCerrar?.()
    if (actual === revision.current) setSesion({ user: null, status: 'ready', error: '' })
  }, [])

  const manejarErrorSesion = useCallback(error => {
    if (error.status !== 401) return
    ++revision.current
    recuperacion.current?.abort()
    setSesion({ user: null, status: 'ready', error: '' })
  }, [])

  return (
    <SessionContext.Provider value={{
      user: sesion.user,
      role: getSessionRole(sesion.user),
      status: sesion.status,
      sessionError: sesion.error,
      registrar,
      iniciarSesion,
      cerrarSesion,
      recuperarSesion,
      manejarErrorSesion,
    }}>
      {children}
    </SessionContext.Provider>
  )
}
