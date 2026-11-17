import { useNavigate } from 'react-router';
import AppSnackbar from '../../components/ui/AppSnackbar';
import SearchBar from '../../components/ui/SearchBar';
import Button from '../../components/ui/Button';
import Checkbox from '../../components/ui/Checkbox';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Textarea from '../../components/ui/Textarea';
import { useEffect, useRef, useState } from 'react';
import { habilidadService } from '../../services/habilidadService';
import { getHomePath, getSessionRole, useSession } from '../../context/SessionContext';
import FormRegistro from '../../components/auth/FormRegistro';
import InputEditarCredenciales from '../../components/auth/InputEditarCredenciales';
import { validarCredencialesRegistro } from '../../utils/validarRegistro.js';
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
    const navigate = useNavigate();
    const { registrar, role } = useSession();
    const [credenciales, setCredenciales] = useState({ password: '', confirmacionPassword: '' });

    const [paso, setPaso] = useState(1);
    const [errorIdentidad, setErrorIdentidad] = useState('');
    const [guardando, setGuardando] = useState(false);
    const [errorGuardado, setErrorGuardado] = useState('');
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
    const nombreRef = useRef(null);
    const buscadorHabilidadesRef = useRef(null);
    const tituloRef = useRef(null);
    const siguienteContactoId = useRef((datosIniciales?.mediosContacto?.length ?? 0) + 1);

    // Ubica el foco al entrar a cada paso.
    useEffect(() => {
        if (paso === 1) {
            (esEdicion ? nombreRef : usuarioRef).current?.focus();
        } else if (paso === 2) {
            buscadorHabilidadesRef.current?.focus();
        } else {
            tituloRef.current?.focus();
        }
    }, [paso, esEdicion]);

    // Obtiene las habilidades del backend.
    useEffect(() => {
        const controller = new AbortController();

        async function cargarHabilidades() {
            setCargandoHabilidades(true);
            setErrorHabilidades('');

            try {
                const habilidades = await habilidadService.obtenerTodas({
                    signal: controller.signal
                });

                if (!controller.signal.aborted) {
                    setHabilidadesDisponibles(habilidades);
                }
            } catch (error) {
                if (!controller.signal.aborted) {
                    setErrorHabilidades(error.message);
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

    function actualizarCredencial(event) {
        const { name, value } = event.target;
        if (name === 'usuario') {
            setIdentidad(actual => ({ ...actual, usuario: value }));
        } else {
            setCredenciales(actual => ({ ...actual, [name]: value }));
        }
        setErrorIdentidad('');
        setErrorGuardado('');
    }

    function continuarIdentidad(event) {
        event.preventDefault();

        if (!esEdicion) {
            const validacion = validarCredencialesRegistro({ ...credenciales, usuario: identidad.usuario });
            if (validacion) {
                setErrorIdentidad(validacion.mensaje);
                event.currentTarget.elements.namedItem(validacion.campo)?.focus();
                return;
            }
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
        setMediosContacto(actuales => actuales.filter(medio => medio.id !== id));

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

        if (!esEdicion) {
            const validacion = validarCredencialesRegistro({ ...credenciales, usuario: identidad.usuario });
            if (validacion) {
                setErrorIdentidad(validacion.mensaje);
                setPaso(1);
                return;
            }
        }

        guardandoRef.current = true;
        setGuardando(true);
        setErrorGuardado('');

        const datos = {
            nombre: identidad.nombre,
            apellido: identidad.apellido,
            usuarioGit: identidad.usuarioGit,
            pronombres: identidad.pronombres,
            descripcion: identidad.descripcion,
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
                const nuevaCuenta = await registrar({
                    usuario: identidad.usuario.trim().toLowerCase(),
                    password: credenciales.password,
                    tipoCuenta: 'colaborador',
                    perfil: datos
                });
                navigate(getHomePath(getSessionRole(nuevaCuenta)), { replace: true, flushSync: true, state: { feedback: { severity: 'success', message: 'Tu cuenta se registró correctamente. ¡Bienvenido/a!' } } });
            }
        } catch (error) {
            setErrorGuardado(error.message);
        } finally {
            guardandoRef.current = false;
            setGuardando(false);
        }
    }

    function agregarMedioContacto() {
        const id = siguienteContactoId.current++;

        setMediosContacto(actuales => [
            ...actuales,
            { id, tipoMedioContacto: 'Email', valor: '', confirmado: false }
        ]);

        setErrorContacto('');
    }

    return (
        <main className="form-page registro-colaborador">
            <div className="form-page__content">
                <h1 ref={tituloRef} tabIndex={-1}>
                    {esEdicion ? 'Editá tu perfil de colaborador' : TITULOS[paso - 1]}
                </h1>

                <p className="form-intro" role="status">
                    Paso {paso} de 3 · {NOMBRES_PASOS[paso - 1]}
                </p>

                {paso === 1 && (
                    <form
                        className="panel"
                        onSubmit={continuarIdentidad}
                    >
                        <p className="form-note">
                            Los campos con * son obligatorios.
                        </p>

                        <div className="form-columns">
                            {esEdicion ? <InputEditarCredenciales /> : <FormRegistro
                                usuario={identidad.usuario}
                                password={credenciales.password}
                                confirmacionPassword={credenciales.confirmacionPassword}
                                onChange={actualizarCredencial}
                                usuarioRef={usuarioRef}
                                error={errorIdentidad}
                                onCloseError={() => setErrorIdentidad('')}
                            />}

                            <div className="form-field">
                                <label htmlFor="nombre">
                                    Nombre (opcional)
                                </label>

                                <Input
                                    ref={nombreRef}
                                    id="nombre"
                                    name="nombre"
                                    type="text"
                                    autoComplete="given-name"
                                    value={identidad.nombre}
                                    onChange={actualizarCampo}
                                />
                            </div>

                            <div className="form-field">
                                <label htmlFor="apellido">
                                    Apellido (opcional)
                                </label>

                                <Input
                                    id="apellido"
                                    name="apellido"
                                    type="text"
                                    autoComplete="family-name"
                                    value={identidad.apellido}
                                    onChange={actualizarCampo}
                                />
                            </div>

                            <div className="form-field">
                                <label htmlFor="usuarioGit">
                                    Usuario de GitHub o GitLab (opcional)
                                </label>

                                <Input
                                    id="usuarioGit"
                                    name="usuarioGit"
                                    type="text"
                                    value={identidad.usuarioGit}
                                    onChange={actualizarCampo}
                                />
                            </div>

                            <div className="form-field">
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
                                                <Checkbox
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

                            <div className="form-field form-field--full">
                                <label htmlFor="descripcion">
                                    Breve presentación (opcional)
                                </label>

                                <Textarea
                                    id="descripcion"
                                    name="descripcion"
                                    rows={4}
                                    value={identidad.descripcion}
                                    onChange={actualizarCampo}
                                />
                            </div>
                        </div>

                        <div className="form-actions form-actions--main">
                            {esEdicion && <Button variant="secondary" to={getHomePath(role)}>Volver al inicio</Button>}
                            <Button type="submit">
                                Continuar
                            </Button>
                        </div>
                    </form>
                )}

                {paso === 2 && (
                    <form
                        className="panel"
                        onSubmit={continuarHabilidades}
                    >
                        <div className="form-field">
                            <SearchBar
                                label="Buscar habilidades"
                                ref={buscadorHabilidadesRef}
                                id="buscar-habilidad"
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
                                <AppSnackbar severity="error">{errorHabilidades}</AppSnackbar>

                                <Button
                                    type="button"
                                    className="habilidades-registro__reintentar"
                                    onClick={() =>
                                        setIntentoCarga(actual => actual + 1)
                                    }
                                >
                                    Reintentar
                                </Button>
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
                                        <Checkbox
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

                        <div className="form-actions form-actions--main">
                            <Button
                              variant="secondary"
                                type="button"
                                onClick={() => setPaso(1)}
                            >
                                Atrás
                            </Button>

                            <Button
                                type="submit"
                                disabled={
                                    cargandoHabilidades ||
                                    Boolean(errorHabilidades)
                                }
                            >
                                Continuar
                            </Button>
                        </div>
                    </form>
                )}

                {paso === 3 && (
                    <form
                        className="panel"
                        onSubmit={enviarFormulario}
                        aria-busy={guardando}
                    >
                        <fieldset className="registro-colaborador__grupo" disabled={guardando}>
                        <p className="form-note">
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

                                <div className="form-columns">
                                    <div className="form-field">
                                        <label htmlFor={`tipo-${medio.id}`}>
                                            Tipo de contacto
                                        </label>

                                        <Select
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
                                        </Select>
                                    </div>

                                    <div className="form-field">
                                        <label htmlFor={`valor-${medio.id}`}>
                                            {medio.tipoMedioContacto === 'Email'
                                                ? 'Correo electrónico'
                                                : 'Número con código de país'}
                                        </label>

                                        <Input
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

                                <div className="registro-colaborador__acciones-contacto">
                                    <Button
                                      variant="secondary"
                                        type="button"
                                        className="contacto-cancelar"
                                        onClick={() => quitarMedioContacto(medio.id)}
                                    >
                                        {medio.confirmado ? 'Eliminar' : 'Cancelar'}
                                    </Button>

                                    {!medio.confirmado && (
                                        <Button
                                            type="button"
                                            onClick={event =>
                                                confirmarMedioContacto(medio.id, event)
                                            }
                                        >
                                            Agregar
                                        </Button>
                                    )}
                                </div>
                            </fieldset>
                        ))}

                        {errorContacto && (
                            <AppSnackbar severity="error" onClose={() => setErrorContacto('')}>{errorContacto}</AppSnackbar>
                        )}
                        {mediosContacto.length === 0 && (
                            <Button
                                type="button"
                                className="contacto-agregar"
                                onClick={agregarMedioContacto}
                            >
                                Agregar medio de contacto
                            </Button>
                        )}

                        <div className="registro-colaborador__notificaciones">
                            <label className="notificaciones-switch">
                                <Checkbox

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

                        <div className="form-actions form-actions--main">
                            <Button variant="secondary" type="button" onClick={() => setPaso(2)}>
                                Atrás
                            </Button>

                            <Button
                                type="submit"
                                disabled={hayContactosPendientes || guardando}
                            >
                                {guardando ? 'Guardando…' : esEdicion ? 'Guardar cambios' : 'Crear cuenta'}
                            </Button>
                        </div>
                        </fieldset>
                        <p role="status">
                            {guardando ? 'Guardando tus datos…' : ''}
                        </p>
                        {errorGuardado && <AppSnackbar severity="error" onClose={() => setErrorGuardado('')}>{errorGuardado}</AppSnackbar>}
                    </form>
                )}
            </div>
        </main>
    );
}
