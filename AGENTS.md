# Acuerdos de trabajo para agentes

Leer este archivo antes de implementar funcionalidades, pantallas, correcciones o cambios de arquitectura. Estas reglas son compartidas por el equipo y forman parte del repositorio.

El objetivo es mantener código limpio, directo, robusto y consistente con lo existente. Resolver el pedido concreto sin agregar funcionalidades, dependencias o abstracciones que no necesita.

Los dos procedimientos al final funcionan como skills documentadas: se siguen según la tarea, sin instalar skills, plugins ni herramientas adicionales.

## 1. Antes de modificar

- Revisar el estado de Git y los archivos relacionados con el pedido. Conservar los cambios existentes de otras personas.
- Buscar componentes, utilidades, estilos y soluciones similares antes de crear otros.
- Leer la implementación real: no asumir que un ejemplo antiguo, un comentario o una pantalla incompleta representa el comportamiento acordado.
- Mantener el cambio dentro del alcance solicitado. Si falta una decisión de producto o un contrato necesario, señalar el punto concreto; no inventarlo.
- Resolver decisiones rutinarias siguiendo los patrones existentes. No detener el trabajo para pedir confirmación sobre cada detalle de implementación.

## 2. Arquitectura y responsabilidades

El proyecto usa React con JavaScript/JSX, Vite, React Router y CSS. Mantener este stack salvo que el pedido requiera cambiarlo.

| Ubicación | Responsabilidad |
| --- | --- |
| `src/router/router.jsx` | Definición central de rutas y asociación con pantallas. |
| `src/layouts/` | Estructura compartida de las páginas. |
| `src/pages/` | Composición de pantallas y lógica específica de cada flujo. |
| `src/components/ui/` | Controles de interfaz reutilizables. |
| `src/components/navigation/` | Header, menú, barra superior y configuración de navegación. |
| `src/context/` | Sesión compartida y rol único de la cuenta. |
| `src/index.css` | Variables globales, estilos generales y clases utilitarias. |
| `src/components/ui/ui.css` | Apariencia y estados de los controles base. |
| `src/styles/shared.css` | Estilos compartidos entre pantallas. |

- Mantener los componentes base independientes de endpoints, roles y reglas de negocio de una pantalla.
- Extraer un componente cuando exista una responsabilidad clara o repetición real. Evitar tanto copiar bloques completos como crear abstracciones para un único detalle trivial.
- Extraer lógica compartida cuando haga falta; no crear capas de servicios, hooks, contextos o carpetas vacías anticipando necesidades futuras.
- Conservar el comportamiento existente durante una refactorización, salvo los cambios solicitados explícitamente.

## 3. Ruteo y navegación

- Definir las rutas únicamente en `src/router/router.jsx`. No crear routers adicionales dentro de pantallas o componentes.
- Mantener la estructura del router y las rutas existentes salvo que el pedido implique modificarlas.
- Usar `kebab-case` para nuevas URLs, por ejemplo `/inicio-colaborador`.
- Usar `Link` o `NavLink` para navegación declarativa. Usar `useNavigate` cuando la navegación dependa de una acción o del resultado de un flujo.
- Para un enlace con apariencia de botón, reutilizar `Button` con la prop `to`.
- Evitar enlaces internos con `<a href>`, recargas de página o navegación mediante `window.location`.
- Al agregar o renombrar una ruta, actualizar sus enlaces, redirecciones y la configuración de navegación afectada. Verificar accesos directos y navegación desde otras pantallas.
- No inventar destinos ni añadir rutas vacías para disimular una funcionalidad pendiente. Si el destino no existe, explicitar la limitación y resolverla según el alcance del pedido.
- Mantener las opciones del menú en `src/components/navigation/navigation.js`. Consultar el rol compartido mediante `useSession`; no deducirlo de la URL ni guardar copias en las pantallas.

### Acuerdo de URLs pendientes

Usar estos destinos al implementar las pantallas correspondientes. El acuerdo no implica que las rutas ya estén registradas: agregarlas al router principal cuando exista la pantalla, sin crear páginas vacías ni routers adicionales.

| URL | Propósito | Perfil |
| --- | --- | --- |
| `/proyectos/:projectId` | Detalle de un proyecto. Reemplaza los enlaces con `/proyecto/...`. | Requiere sesión; colaborador o colectivo propietario. |
| `/mis-proyectos` | Proyectos en los que participa o que administra la cuenta. | Colaborador y colectivo. |
| `/colaboradores` | Explorar colaboradores. | Colectivo. |
| `/postulaciones` | Consultar postulaciones recibidas. | Colectivo. |
| `/habilidades` | Editar las habilidades propias. | Colaborador. |

Las pantallas compartidas conservan una única URL y adaptan sus datos y acciones a la sesión. Mantener `/inicio-colaborador`, `/inicio-colectivo`, `/notificaciones` y las rutas existentes de registro y edición de perfiles. No crear aliases con el nombre del rol para resolver la navegación compartida.

## 4. Componentes y accesibilidad

- Reutilizar `Button`, `Input`, `Select`, `Checkbox`, `Textarea` y `SearchBar` desde `src/components/ui/`. No volver a implementar estos controles con etiquetas sueltas en las pantallas.
- Reutilizar `PageToolbar`, `AppHeader` y `Sidebar` cuando corresponda; no copiar su estructura para otra pantalla.
- Si un control necesita una variante reutilizable, extender el componente base de forma pequeña y compatible. Los ajustes exclusivos de distribución pertenecen a la pantalla.
- Usar botones para acciones y enlaces para navegación. Definir el tipo de los botones dentro de formularios para evitar envíos accidentales.
- Conservar etiquetas asociadas a los campos, nombres accesibles para botones de iconos, foco visible y navegación con teclado. Un placeholder no reemplaza a una etiqueta.
- Mantener los estados necesarios de carga, error, vacío, éxito y deshabilitado. Preservar los datos del formulario cuando falla una operación.
- Usar `lucide-react` para iconos de interfaz, como los del menú y las acciones. Evitar dibujos CSS o emojis que dupliquen iconos ya disponibles.

## 5. CSS y consistencia visual

- Usar las variables de `src/index.css` para colores, fuentes, bordes, radios y demás valores comunes. Revisar si ya existe un token antes de agregar otro.
- Reutilizar las clases compartidas, por ejemplo `panel`, `form-field`, `form-columns`, `form-actions`, `form-error`, `full-width` y `sr-only`, cuando correspondan.
- Mantener la apariencia y los estados de los controles en `ui.css`; no redefinir el mismo botón o campo en cada CSS de pantalla.
- Reservar el CSS específico para distribución, contenido o detalles propios de la pantalla. Evitar selectores globales de nombres genéricos que afecten otras páginas accidentalmente.
- No agregar estilos inline ni usar `!important` para tapar problemas de cascada. Resolver la responsabilidad y especificidad de la regla.
- Al unificar estilos, eliminar las reglas reemplazadas. Si un archivo queda vacío o sus pocas reglas pasan a estilos compartidos, eliminarlo junto con sus imports.
- Comprobar escritorio y móvil cuando cambie la interfaz: sin desbordes horizontales, controles cortados ni pérdida de legibilidad.
- Mantener los recursos visuales del proyecto en archivos estables; evitar nuevas dependencias de enlaces temporales para logos o imágenes permanentes.

## 6. Código limpio y robustez

- Usar nombres descriptivos. Para nuevos componentes y pantallas, usar `PascalCase` en el componente y su archivo JSX; mantener nombres consistentes para sus estilos.
- Respetar las ubicaciones actuales y no renombrar masivamente archivos o carpetas ajenos al pedido para imponer una convención.
- Calcular los valores derivados durante el render cuando sea suficiente; no duplicarlos en `useState`.
- Usar `useEffect` para sincronización con sistemas externos o efectos necesarios, no para calcular valores derivados ni encadenar estados evitables.
- Conservar los efectos necesarios de carga de datos, cancelación y manejo del foco. Simplificar lógica redundante sin eliminar protecciones que evitan errores reales.
- Validar entradas y respuestas según el contrato y el caso de uso. Evitar validaciones repetidas, compatibilidades hipotéticas y comprobaciones defensivas sin una necesidad concreta.
- Manejar los fallos de red y respuestas fallidas en las operaciones reales. No simular éxito ni ocultar errores para que una pantalla parezca funcionar.
- Definir las peticiones de cada recurso en su servicio dentro de `src/services/` (`authService`, `colaboradorService`, `colectivoService`, `habilidadService` y `ubicacionService`). Las pantallas llaman a sus operaciones; las URLs, métodos HTTP y codificación de IDs pertenecen a los servicios. Agregar operaciones según los flujos que se implementen.
- Mantener `src/services/api.js` como cliente HTTP común, respetando `VITE_API_BASE_URL` y usando `/api` como base predeterminada. Los servicios pasan el cuerpo como objeto y conservan `signal` para cancelación. El cliente incluye las cookies y devuelve los datos JSON o `null` para las respuestas vacías admitidas.
- Usar el mensaje del backend y conservar `status`, `issues` y `errors` de `ApiError`. No agregar mensajes por código HTTP, redirecciones ni reintentos automáticos al cliente HTTP; la navegación y recuperación de sesión corresponden al flujo de sesión.
- No agregar dependencias salvo que sean necesarias para el pedido y no exista una solución razonable con el stack actual.
- Eliminar imports y variables sin uso, `console.log`, código muerto y bloques de código comentado. Conservar comentarios que expliquen una decisión o restricción que no resulte evidente.

## 7. Limitaciones actuales que deben respetarse

- Cada cuenta tiene un único rol: colaborador u organización/colectivo. No existe un cambio de rol de la cuenta en la interfaz del producto. `guest` representa una sesión sin autenticar.
- `SessionProvider` y `useSession` centralizan la identidad real, la recuperación de sesión y las operaciones de autenticación mediante `authService`. La identidad permanece en memoria y se recupera con `/auth/me` usando la cookie HttpOnly del backend. No guardar credenciales ni identidad en `localStorage` o `sessionStorage`. No hay selector de rol de desarrollo.
- El registro usa una única petición a `/auth/register` con `usuario`, `password`, `tipoCuenta` y los datos del Colaborador o Colectivo en `perfil`. `profileId` referencia esa entidad y no un Perfil requerido de proyecto. La confirmación de contraseña se valida solo en el frontend y no se envía al backend.
- Login y registro exitosos siempre llevan al inicio del rol. Las rutas privadas envían visitantes al login sin recordar el destino anterior; las rutas de login, registro y elección de rol redirigen cuentas autenticadas a su inicio. El logout exitoso vuelve a `/`.
- Un 401 al recuperar sesión representa un visitante; en operaciones protegidas invalida la identidad. Un 403 no cierra sesión. Los errores de conexión o servidor al recuperar sesión se muestran con reintento manual. El cliente HTTP no decide estas acciones.
- El menú consume el rol real mediante `useSession`; su filtrado no otorga autorización. El backend verifica los permisos de cada operación. Cambiar de URL o recargar no cambia el tipo de cuenta.
- La edición consulta y guarda con `user.profileId`. Las URLs de edición con otro ID redirigen a la URL propia antes de consultar datos. Construir enlaces de edición con `getProfileEditPath(user)`.
- En edición no se muestran ni se envían campos de usuario de acceso o contraseña; el botón de cambio de credenciales está deshabilitado hasta implementar esa operación. El registro conserva sus credenciales. El nombre del colectivo y los datos personales se editan independientemente de la cuenta. Un guardado exitoso de edición redirige al inicio del rol sin reemplazar la identidad de `SessionProvider`; si falla, conserva los datos del formulario.
- Los inicios consultan el perfil y la actividad real con estado local, sin otro contexto ni almacenamiento persistente. Al volver desde edición se consultan nuevamente. El colaborador muestra sus proyectos activos e invitaciones. Los colaboradores del colectivo se cuentan sin duplicados.
- Los servicios de proyectos, perfiles requeridos, colaboraciones, postulaciones e invitaciones contienen las operaciones del contrato actual. `proyectosService.obtenerPropios(cuenta)` distingue proyectos del colectivo de participaciones del colaborador. `/colaboradores/:id/proyectos` sigue siendo la consulta de recomendaciones, no la de participaciones. No cambiar URLs en el frontend sin una ruta correspondiente en el backend.
- Las notificaciones consultan invitaciones reales para colaboradores y nuevas postulaciones para colectivos. Cada rol consulta y marca sus propias notificaciones; las del colectivo enlazan al detalle del proyecto. La postulación anónima no revela identidad en el mensaje. Los contadores se consultan por pantalla, sin caché global ni actualización en tiempo real.
- Explorar proyectos, Mis proyectos y las postulaciones de ambos roles consultan datos reales mediante los servicios existentes. Las postulaciones propias usan `GET /colaboradores/:idColaborador/postulaciones`, limitado al colaborador de la sesión. Las recibidas se consultan por proyecto propio; las decisiones se persisten antes de actualizar la interfaz. Los filtros se aplican sobre los resultados reales y no se anuncia un orden por fecha sin respaldo del contrato.
- `SessionContext.js` reúne `useSession`, `useDatosCuenta` y la obtención de iniciales. `useDatosCuenta` consulta perfil y notificaciones del rol con estado local por pantalla, sin agregar esos datos al contexto ni usar caché compartida. `presentarProyecto` adapta el DTO a las tarjetas conservando habilidades, modalidades y compromisos por perfil requerido, y calcula avance con los logros persistidos.
- Hay enlaces cuyo destino todavía no está implementado. No asumir que una opción del menú equivale a una ruta funcional.
- `/colaboradores` está disponible para colectivos. Permite elegir un solo proyecto propio; reúne, sin duplicar personas, los candidatos devueltos por `/colaboradores?idProyecto=...&idPerfil=...` para cada perfil requerido. El backend limita estos candidatos a personas que aceptan invitaciones y cumplen las habilidades requeridas. Sin proyecto seleccionado usa el listado general.
- La vista de avance está en `/proyectos/:projectId/logros`. Calcula el porcentaje con los logros del proyecto. La carga de logros requiere el rol `collective`, `user.profileId` de sesión y comprobar la pertenencia mediante `/colectivos/:id`. El dominio del backend define `linkSistema` y `codigoFuente`, pero su esquema persistido todavía no los incluye; la vista informa cuando esos enlaces no están disponibles.
- El feedback reutiliza `AppSnackbar` (Snackbar de MUI y tokens de la app), arriba al centro con transición descendente. Las variantes error, success, warning e info se cierran a los cinco segundos o manualmente. El estado de cada aviso permanece local y no hay cola de notificaciones. Los errores del cliente HTTP priorizan `issues[0].message`, `errors[0]` y `message`, conservando los metadatos de `ApiError`. Las confirmaciones tras redirigir viajan en `location.state.feedback` y se muestran en `NavigationFeedback`; no hay contexto global de avisos. El registro navega con `flushSync` para conservar su confirmación frente a la redirección de `GuestOnly`.
- El detalle permite postularse directamente a cada perfil requerido mediante `POST /postulaciones`, usando `user.profileId` y un checkbox de anonimato por perfil. Combina apertura, vencimiento y cupo con las habilidades requeridas, pendientes propias y participaciones actuales. Una creación exitosa muestra la pendiente en el detalle y se consulta desde Mis postulaciones; no reserva cupo ni crea una colaboración. Las postulaciones no anónimas muestran identidad al colectivo, sin contactos ni usuario de GitHub; las anónimas reservan la identidad hasta la aceptación. Se permiten distintos perfiles y nuevas postulaciones después de un rechazo.
- El colectivo puede aceptar o rechazar postulaciones desde el detalle de su proyecto. Una aceptación consulta nuevamente el proyecto para actualizar equipo y cupos. El colaborador puede cancelar sus pendientes desde el detalle o Mis postulaciones mediante `PATCH /postulaciones/:idPostulacion/cancelacion`; el historial conserva el estado `Cancelada`. El detalle y Mis postulaciones vuelven a consultar al recuperar foco para reflejar decisiones de otra sesión.
- Logros consulta y guarda con los servicios y el cliente HTTP común. El propietario puede agregar logros y alternar su estado completado con feedback de éxito y error.
- El router y los archivos fuente son la referencia del estado actual. Actualizar estas notas cuando se resuelvan las limitaciones.
- La creación de proyectos comparte un borrador en memoria mediante el Outlet de `/crear-proyecto`: el primer paso no persiste y el segundo envía un único POST con al menos un perfil. Recargar descarta el borrador y el acceso directo al segundo paso vuelve al primero. El detalle `/proyectos/:projectId` admite ambos roles; el colectivo propietario puede editar, finalizar y eliminar. `/proyectos/:projectId/editar` guarda los datos generales con los IDs de los perfiles actuales y administra cada perfil mediante sus endpoints específicos. Los payloads se construyen con campos explícitos, códigos de habilidades y sin fecha o cupo vacíos.

## 8. Procedimiento: implementar una pantalla

Aplicar al crear una pantalla o ampliar sustancialmente una existente.

1. Revisar la pantalla más parecida, el layout, las rutas y los componentes reutilizables. Identificar el flujo y los datos que necesita el pedido.
2. Componer la pantalla con los controles base y los bloques compartidos. Extraer nuevas piezas solo cuando exista una responsabilidad clara o repetición real.
3. Implementar la lógica mínima necesaria. Conectar datos reales si corresponde al pedido; mantener explícitos los datos simulados y los comportamientos pendientes.
4. Aplicar tokens y clases compartidas. Agregar CSS local únicamente para los detalles propios y adaptar la distribución a móvil.
5. Si corresponde agregar o cambiar una ruta, hacerlo en el router principal y actualizar los puntos de navegación afectados, incluido el rol temporal del menú.
6. Verificar el flujo, los campos, las acciones, los estados relevantes y la navegación con teclado. Comprobar escritorio y móvil cuando haya cambios visuales.
7. Revisar el diff y aplicar el procedimiento de consistencia antes de dar por terminada la tarea.

## 9. Procedimiento: revisar la consistencia de un cambio

Aplicar al cerrar una implementación, corrección o refactorización. Si el pedido es solo de revisión, informar hallazgos sin modificar archivos.

1. Comparar el diff con el pedido: detectar cambios ajenos, comportamiento alterado accidentalmente o funcionalidades agregadas sin necesidad.
2. Buscar controles, bloques JSX, lógica y estilos duplicados. Verificar el uso de componentes base y la separación de responsabilidades.
3. Revisar las rutas y sus referencias, la navegación por rol y los destinos afectados. Comprobar que no se haya agregado otro router.
4. Revisar estados y efectos, errores de red, conservación de datos del formulario, etiquetas accesibles y estados deshabilitados cuando correspondan.
5. Eliminar residuos de la modificación: imports huérfanos, CSS sin uso, logs y código comentado irrelevante. Evitar limpiezas masivas ajenas al alcance.
6. Si se modificó código de la aplicación, ejecutar `npm run lint` y `npm run build`. Verificar además el comportamiento afectado con pruebas proporcionadas al cambio; no instalar herramientas ni escribir pruebas que solo repitan la implementación por cumplir una formalidad.
7. Si cambió la UI, revisar las pantallas afectadas y su adaptación a móvil. Si cambió una interacción, verificar su resultado y los errores relevantes.
8. Informar qué cambió, qué se verificó y cualquier limitación real. Si una comprobación requiere un backend o una herramienta no disponible, indicarlo sin presentarla como aprobada.

Para cambios exclusivamente de documentación, revisar exactitud, rutas y referencias; no es necesario compilar la aplicación.

## 10. Mantenimiento de estos acuerdos

Mantener este archivo como fuente única de las reglas del equipo. Si se incorpora una decisión de arquitectura o una convención nueva acordada para el proyecto, actualizarlo en el mismo cambio. Evitar duplicar las mismas instrucciones en múltiples archivos o convertir soluciones puntuales en reglas generales.
