import { useEffect, useRef, useState } from 'react';
import './RegistrarseColaborador.css';

const OPCIONES_PRONOMBRES = [
    { value: 'ella/ellas', label: 'Ella / ellas' },
    { value: 'el/ellos', label: 'Él / ellos' },
    { value: 'elle/elles', label: 'Elle / elles' }
];

const TITULOS = [
    'Empecemos por vos',
    'Tus habilidades',
    'Cómo contactarte'
];

const NOMBRES_PASOS = ['Identidad', 'Habilidades', 'Contacto'];

export default function RegistrarseColaborador({
    modo = 'registro',
    datosIniciales = null,
    onGuardar
}) {
    const esEdicion = modo === 'edicion';

    const [paso, setPaso] = useState(1);
    const [errorIdentidad, setErrorIdentidad] = useState('');
    const [guardando, setGuardando] = useState(false);
    const [errorGuardado, setErrorGuardado] = useState('');
    const [guardado, setGuardado] = useState(false);
    const guardandoRef = useRef(false);

    const [identidad, setIdentidad] = useState({
        usuario: datosIniciales?.usuario ?? '',
        nombre: datosIniciales?.nombre ?? '',
        apellido: datosIniciales?.apellido ?? '',
        usuarioGit: datosIniciales?.usuarioGit ?? '',
        pronombres: datosIniciales?.pronombres ?? [],
        descripcion: datosIniciales?.descripcion ?? ''
    });

    const [habilidadesDisponibles, setHabilidadesDisponibles] = useState([]);
    const [habilidadesSeleccionadas, setHabilidadesSeleccionadas] = useState(() =>
        (datosIniciales?.habilidades ?? []).map(habilidad =>
            typeof habilidad === 'string' ? habilidad : habilidad.codigoHabilidad
        )
    );
    const [busquedaHabilidad, setBusquedaHabilidad] = useState('');
    const [cargandoHabilidades, setCargandoHabilidades] = useState(true);
    const [errorHabilidades, setErrorHabilidades] = useState('');
    const [intentoCarga, setIntentoCarga] = useState(0);

    const [mediosContacto, setMediosContacto] = useState(() => [
        ...(datosIniciales?.mediosContacto ?? []).map((medio, indice) => ({
            ...medio,
            id: indice,
            confirmado: true
        })),
        {
            id: datosIniciales?.mediosContacto?.length ?? 0,
            tipoMedioContacto: 'Email',
            valor: '',
            confirmado: false
        }
    ]);

    const [errorContacto, setErrorContacto] = useState('');
    const [enviarNotificaciones, setEnviarNotificaciones] = useState(
        datosIniciales?.enviarNotificaciones ?? false
    );

    const usuarioRef = useRef(null);
    const buscadorHabilidadesRef = useRef(null);
    const tituloRef = useRef(null);
    const siguienteContactoId = useRef((datosIniciales?.mediosContacto?.length ?? 0) + 1);

    // Ubica el foco al entrar a cada paso.
    useEffect(() => {
        if (paso === 1) {
            usuarioRef.current?.focus();
        } else if (paso === 2) {
            buscadorHabilidadesRef.current?.focus();
        } else {
            tituloRef.current?.focus();
        }
    }, [paso]);


    // Obtiene las habilidades del backend.
    useEffect(() => {
        const controller = new AbortController();

        async function cargarHabilidades() {
            setCargandoHabilidades(true);
            setErrorHabilidades('');

            try {
                const baseUrl = (
                    import.meta.env.VITE_API_BASE_URL ||
                    'http://localhost:3000'
                ).replace(/\/$/, '');

                const respuesta = await fetch(`${baseUrl}/habilidades`, {
                    signal: controller.signal
                });

                if (!respuesta.ok) {
                    throw new Error('No se pudieron cargar las habilidades.');
                }

                const habilidades = await respuesta.json();

                if (
                    !Array.isArray(habilidades) ||
                    habilidades.some(habilidad =>
                        !habilidad ||
                        typeof habilidad.codigoHabilidad !== 'string' ||
                        typeof habilidad.titulo !== 'string'
                    )
                ) {
                    throw new Error('El catálogo recibido no es válido.');
                }

                if (!controller.signal.aborted) {
                    setHabilidadesDisponibles(habilidades);
                }
            } catch {
                if (!controller.signal.aborted) {
                    setErrorHabilidades(
                        'No pudimos cargar las habilidades. Probá nuevamente.'
                    );
                }
            } finally {
                if (!controller.signal.aborted) {
                    setCargandoHabilidades(false);
                }
            }
        }

        cargarHabilidades();

        return () => controller.abort();
    }, [intentoCarga]);

    function actualizarCampo(event) {
        const { name, value } = event.target;

        setIdentidad(actual => ({
            ...actual,
            [name]: value
        }));

        if (name === 'usuario') {
            setErrorIdentidad('');
        }
    }

    function actualizarPronombres(event) {
        const { value, checked } = event.target;

        setIdentidad(actual => ({
            ...actual,
            pronombres: checked
                ? [...actual.pronombres, value]
                : actual.pronombres.filter(pronombre => pronombre !== value)
        }));
    }

    function continuarIdentidad(event) {
        event.preventDefault();

        if (!identidad.usuario.trim()) {
            setErrorIdentidad('Ingresá un usuario o nombre de fantasía.');
            usuarioRef.current?.focus();
            return;
        }

        setErrorIdentidad('');
        setPaso(2);
    }

    function actualizarHabilidad(event) {
        const { value, checked } = event.target;

        setHabilidadesSeleccionadas(actuales =>
            checked
                ? [...actuales, value]
                : actuales.filter(codigo => codigo !== value)
        );
    }

    function continuarHabilidades(event) {
        event.preventDefault();
        setPaso(3);
    }

    function confirmarMedioContacto(id, event) {
        const medio = mediosContacto.find(contacto => contacto.id === id);

        if (!medio || medio.confirmado) return;

        const input = event.currentTarget
            .closest('fieldset')
            .querySelector('input');

        if (!medio.valor.trim()) {
            setErrorContacto('Completá el contacto antes de agregarlo.');
            input?.focus();
            return;
        }

        if (!input.reportValidity()) return;

        const nuevoId = siguienteContactoId.current++;

        setMediosContacto(actuales => [
            ...actuales.map(contacto =>
                contacto.id === id
                    ? {
                        ...contacto,
                        valor: contacto.valor.trim(),
                        confirmado: true
                    }
                    : contacto
            ),
            {
                id: nuevoId,
                tipoMedioContacto: 'Email',
                valor: '',
                confirmado: false
            }
        ]);

        setErrorContacto('');
    }

    function actualizarMedioContacto(id, campo, valor) {
        setMediosContacto(actuales =>
            actuales.map(medio =>
                medio.id === id && !medio.confirmado
                    ? { ...medio, [campo]: valor }
                    : medio
            )
        );

        setErrorContacto('');
    }

    function quitarMedioContacto(id) {
            setMediosContacto(actuales =>
                actuales.filter(medio => medio.id !== id)
            );

        setErrorContacto('');
    }


    const habilidadesFiltradas = habilidadesDisponibles.filter(habilidad =>
        habilidad.titulo.toLocaleLowerCase('es').includes(
            busquedaHabilidad.trim().toLocaleLowerCase('es')
        )
    );

    const hayContactosPendientes = mediosContacto.some(
        medio => !medio.confirmado && medio.valor.trim() !== ''
    );

    async function enviarFormulario(event) {
        event.preventDefault();
        if (guardandoRef.current || hayContactosPendientes) return;

        guardandoRef.current = true;
        setGuardando(true);
        setErrorGuardado('');
        setGuardado(false);

        const datos = {
            ...identidad,
            usuario: identidad.usuario.trim(),
            habilidades: habilidadesSeleccionadas,
            mediosContacto: mediosContacto
                .filter(medio => medio.confirmado)
                .map(({ tipoMedioContacto, valor }) => ({ tipoMedioContacto, valor })),
            enviarNotificaciones
        };

        try {
            if (onGuardar) {
                await onGuardar(datos);
            } else {
                const baseUrl = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
                const respuesta = await fetch(`${baseUrl}/colaboradores`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(datos)
                });
                if (!respuesta.ok) throw new Error('No se pudo crear la cuenta.');
            }
            setGuardado(true);
        } catch {
            setErrorGuardado('No pudimos guardar los datos. Siguen en el formulario para que puedas reintentar.');
        } finally {
            guardandoRef.current = false;
            setGuardando(false);
        }
    }

    function agregarMedioContacto() {
    const id = siguienteContactoId.current++;

    setMediosContacto(actuales => [
        ...actuales,
        {
            id,
            tipoMedioContacto: 'Email',
            valor: '',
            confirmado: false
        }
    ]);

    setErrorContacto('');
}


    return (
        <main className="registro-colaborador">
            <div className="registro-colaborador__contenido">
                <h1 ref={tituloRef} tabIndex={-1}>
                    {esEdicion ? 'Editá tu perfil de colaborador' : TITULOS[paso - 1]}
                </h1>

                <p className="registro-colaborador__paso" role="status">
                    Paso {paso} de 3 · {NOMBRES_PASOS[paso - 1]}
                </p>

                {/* PASO 1: IDENTIDAD */}
                {paso === 1 && (
                    <form
                        className="registro-colaborador__formulario"
                        onSubmit={continuarIdentidad}
                        onChange={() => setGuardado(false)}
                    >
                        <p className="registro-colaborador__aviso">
                            Los campos con * son obligatorios.
                        </p>

                        <div className="registro-colaborador__campos">
                            <div className="registro-colaborador__campo registro-colaborador__campo--completo">
                                <label htmlFor="usuario">
                                    Usuario / nombre de fantasía *
                                </label>

                                <input
                                    ref={usuarioRef}
                                    id="usuario"
                                    name="usuario"
                                    type="text"
                                    autoComplete="username"
                                    value={identidad.usuario}
                                    onChange={actualizarCampo}
                                    aria-describedby={
                                        errorIdentidad
                                            ? 'usuario-ayuda usuario-error'
                                            : 'usuario-ayuda'
                                    }
                                    aria-invalid={Boolean(errorIdentidad)}
                                    required
                                />

                                <p id="usuario-ayuda">
                                    Podés usar un alias. No necesitás indicar
                                    tu nombre real para participar.
                                </p>

                                {errorIdentidad && (
                                    <p
                                        id="usuario-error"
                                        className="registro-colaborador__error"
                                        role="alert"
                                    >
                                        {errorIdentidad}
                                    </p>
                                )}
                            </div>

                            <div className="registro-colaborador__campo">
                                <label htmlFor="nombre">
                                    Nombre (opcional)
                                </label>

                                <input
                                    id="nombre"
                                    name="nombre"
                                    type="text"
                                    autoComplete="given-name"
                                    value={identidad.nombre}
                                    onChange={actualizarCampo}
                                />
                            </div>

                            <div className="registro-colaborador__campo">
                                <label htmlFor="apellido">
                                    Apellido (opcional)
                                </label>

                                <input
                                    id="apellido"
                                    name="apellido"
                                    type="text"
                                    autoComplete="family-name"
                                    value={identidad.apellido}
                                    onChange={actualizarCampo}
                                />
                            </div>

                            <div className="registro-colaborador__campo">
                                <label htmlFor="usuarioGit">
                                    Usuario de GitHub o GitLab (opcional)
                                </label>

                                <input
                                    id="usuarioGit"
                                    name="usuarioGit"
                                    type="text"
                                    value={identidad.usuarioGit}
                                    onChange={actualizarCampo}
                                />
                            </div>

                            <div className="registro-colaborador__campo">
                                <span id="pronombres-etiqueta">
                                    Pronombres (opcional)
                                </span>

                                <details className="pronombres-desplegable">
                                    <summary
                                        id="pronombres-control"
                                        aria-labelledby="pronombres-etiqueta pronombres-seleccion"
                                    >
                                        <span id="pronombres-seleccion">
                                            {identidad.pronombres.length > 0
                                                ? identidad.pronombres.join(', ')
                                                : 'Seleccionar pronombres'}
                                        </span>
                                    </summary>

                                    <fieldset className="pronombres-desplegable__opciones">
                                        <legend>
                                            Elegí uno o más pronombres
                                        </legend>

                                        {OPCIONES_PRONOMBRES.map(opcion => (
                                            <label
                                                className="pronombres-desplegable__opcion"
                                                key={opcion.value}
                                            >
                                                <input
                                                    type="checkbox"
                                                    name="pronombres"
                                                    value={opcion.value}
                                                    checked={identidad.pronombres.includes(
                                                        opcion.value
                                                    )}
                                                    onChange={actualizarPronombres}
                                                />

                                                {opcion.label}
                                            </label>
                                        ))}
                                    </fieldset>
                                </details>
                            </div>

                            <div className="registro-colaborador__campo registro-colaborador__campo--completo">
                                <label htmlFor="descripcion">
                                    Breve presentación (opcional)
                                </label>

                                <textarea
                                    id="descripcion"
                                    name="descripcion"
                                    rows={4}
                                    value={identidad.descripcion}
                                    onChange={actualizarCampo}
                                />
                            </div>
                        </div>

                        <div className="registro-colaborador__acciones registro-colaborador__acciones--solo">
                            <button type="submit">
                                Continuar
                            </button>
                        </div>
                    </form>
                )}

                {/* PASO 2: HABILIDADES */}
                {paso === 2 && (
                    <form
                        className="registro-colaborador__formulario"
                        onSubmit={continuarHabilidades}
                        onChange={() => setGuardado(false)}
                    >
                        <div className="registro-colaborador__campo">
                            <label htmlFor="buscar-habilidad">
                                Buscar habilidades
                            </label>

                            <input
                                ref={buscadorHabilidadesRef}
                                id="buscar-habilidad"
                                type="search"
                                placeholder="Ej.: React, Java, testing…"
                                value={busquedaHabilidad}
                                onChange={event =>
                                    setBusquedaHabilidad(event.target.value)
                                }
                            />
                        </div>

                        <p
                            className="habilidades-registro__contador"
                            role="status"
                        >
                            Habilidades seleccionadas: {
                                habilidadesSeleccionadas.length
                            }
                        </p>

                        {cargandoHabilidades ? (
                            <p role="status">
                                Cargando habilidades…
                            </p>
                        ) : errorHabilidades ? (
                            <>
                                <p role="alert">
                                    {errorHabilidades}
                                </p>

                                <button
                                    type="button"
                                    onClick={() =>
                                        setIntentoCarga(actual => actual + 1)
                                    }
                                >
                                    Reintentar
                                </button>
                            </>
                        ) : habilidadesDisponibles.length === 0 ? (
                            <p>
                                Todavía no hay habilidades disponibles.
                            </p>
                        ) : (
                            <fieldset className="habilidades-registro__lista">
                                <legend>
                                    Seleccioná las habilidades que querés aportar
                                </legend>

                                {habilidadesFiltradas.length === 0 && (
                                    <p role="status">
                                        No encontramos habilidades con esa búsqueda.
                                    </p>
                                )}

                                {habilidadesFiltradas.map(habilidad => (
                                    <label
                                        className="habilidades-registro__opcion"
                                        key={habilidad.codigoHabilidad}
                                    >
                                        <input
                                            type="checkbox"
                                            name="habilidades"
                                            value={habilidad.codigoHabilidad}
                                            checked={habilidadesSeleccionadas.includes(
                                                habilidad.codigoHabilidad
                                            )}
                                            onChange={actualizarHabilidad}
                                        />

                                        <span>
                                            {habilidad.titulo}
                                        </span>
                                    </label>
                                ))}
                            </fieldset>
                        )}

                        <div className="registro-colaborador__acciones">
                            <button
                                type="button"
                                onClick={() => setPaso(1)}
                            >
                                Atrás
                            </button>

                            <button
                                type="submit"
                                disabled={
                                    cargandoHabilidades ||
                                    Boolean(errorHabilidades)
                                }
                            >
                                Continuar
                            </button>
                        </div>
                    </form>
                )}

                {/* PASO 3: CONTACTO */}
                {paso === 3 && (
                    <form
                        className="registro-colaborador__formulario"
                        onSubmit={enviarFormulario}
                        onChange={() => setGuardado(false)}
                        aria-busy={guardando}
                    >
                        <fieldset className="registro-colaborador__grupo" disabled={guardando}>
                        <p className="registro-colaborador__aviso">
                            {esEdicion
                                ? 'Podés mantener, eliminar o agregar medios de contacto. '
                                : 'Podés registrarte sin agregar medios de contacto. '}
                            Completá un contacto y presioná Agregar para confirmarlo.
                            Estos datos no son públicos: el colectivo podrá consultarlos
                            cuando acepte tu postulación.
                        </p>

                        {mediosContacto.map((medio, indice) => (
                            <fieldset
                                className="registro-colaborador__medio"
                                key={medio.id}
                            >
                                <legend>
                                    Medio de contacto {indice + 1}
                                    {medio.confirmado ? ' · Agregado' : ''}
                                </legend>

                                <div className="registro-colaborador__campos">
                                    <div className="registro-colaborador__campo">
                                        <label htmlFor={`tipo-${medio.id}`}>
                                            Tipo de contacto
                                        </label>

                                        <select
                                            id={`tipo-${medio.id}`}
                                            value={medio.tipoMedioContacto}
                                            disabled={medio.confirmado}
                                            onChange={event =>
                                                actualizarMedioContacto(
                                                    medio.id,
                                                    'tipoMedioContacto',
                                                    event.target.value
                                                )
                                            }
                                        >
                                            <option value="Email">Email</option>
                                            <option value="WhatsApp">WhatsApp</option>
                                            <option value="SMS">SMS</option>
                                        </select>
                                    </div>

                                    <div className="registro-colaborador__campo">
                                        <label htmlFor={`valor-${medio.id}`}>
                                            {medio.tipoMedioContacto === 'Email'
                                                ? 'Correo electrónico'
                                                : 'Número con código de país'}
                                        </label>

                                        <input
                                            id={`valor-${medio.id}`}
                                            type={
                                                medio.tipoMedioContacto === 'Email'
                                                    ? 'email'
                                                    : 'tel'
                                            }
                                            autoComplete={
                                                medio.tipoMedioContacto === 'Email'
                                                    ? 'email'
                                                    : 'tel'
                                            }
                                            value={medio.valor}
                                            readOnly={medio.confirmado}
                                            onChange={event =>
                                                actualizarMedioContacto(
                                                    medio.id,
                                                    'valor',
                                                    event.target.value
                                                )
                                            }
                                        />
                                    </div>
                                </div>

                                <div className="registro-colaborador__acciones">
                                    <button
                                        type="button"
                                        className="contacto-cancelar"
                                        onClick={() => quitarMedioContacto(medio.id)}
                                    >
                                        {medio.confirmado ? 'Eliminar' : 'Cancelar'}
                                    </button>

                                    {!medio.confirmado && (
                                        <button
                                            type="button"
                                            onClick={event =>
                                                confirmarMedioContacto(medio.id, event)
                                            }
                                        >
                                            Agregar
                                        </button>
                                    )}
                                </div>
                            </fieldset>
                        ))}

                        {errorContacto && (
                            <p role="alert">{errorContacto}</p>
                        )}
                        {mediosContacto.length === 0 && (
                            <button
                                type="button"
                                className="contacto-agregar"
                                onClick={agregarMedioContacto}
                            >
                                Agregar medio de contacto
                            </button>
                        )}

                        <div className="registro-colaborador__notificaciones">
                            <label className="notificaciones-switch">
                                <input
                                    type="checkbox"
                                    role="switch"
                                    checked={enviarNotificaciones}
                                    onChange={event =>
                                        setEnviarNotificaciones(event.target.checked)
                                    }
                                />

                                <span
                                    className="notificaciones-switch__control"
                                    aria-hidden="true"
                                />

                                <span>
                                    Quiero recibir mensajes internos sobre proyectos
                                    relacionados con mis habilidades.
                                </span>
                            </label>
                        </div>
                        {hayContactosPendientes && (
                            <p role="status">
                                Confirmá el contacto con Agregar o descartalo con Cancelar.
                            </p>
                        )}

                        <div className="registro-colaborador__acciones">
                            <button type="button" onClick={() => setPaso(2)}>
                                Atrás
                            </button>

                            <button
                                type="submit"
                                disabled={hayContactosPendientes || guardando || (!esEdicion && guardado)}
                            >
                                {guardando ? 'Guardando…' : esEdicion ? 'Guardar cambios' : 'Crear cuenta'}
                            </button>
                        </div>
                        </fieldset>
                        <p role="status">
                            {guardando ? 'Guardando tus datos…' : guardado
                                ? esEdicion ? 'Los cambios se guardaron correctamente.' : 'Tu cuenta se creó correctamente.'
                                : ''}
                        </p>
                        {errorGuardado && <p className="registro-colaborador__error" role="alert">{errorGuardado}</p>}
                    </form>
                )}
            </div>
        </main>
    );
}
