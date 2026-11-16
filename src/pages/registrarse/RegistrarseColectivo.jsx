import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import './RegistrarseColectivo.css';

const API_URL = (
    import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000'
).replace(/\/$/, '');

const TIPOS_COLECTIVO = [
    { value: 'Fundacion', label: 'Fundación' },
    { value: 'Asociacion barrial', label: 'Asociación barrial' },
    { value: 'ONG', label: 'ONG' },
    { value: 'Asamblea', label: 'Asamblea' }
];

export default function RegistrarseColectivo({ modo = 'registro', datosIniciales = null, onGuardar }) {
    const esEdicion = modo === 'edicion';
    const navigate = useNavigate();
    const nombreRef = useRef(null);
    const mensajeRef = useRef(null);
    const enviandoRef = useRef(false);

    const [datos, setDatos] = useState({
        nombre: datosIniciales?.nombre ?? '',
        descripcion: datosIniciales?.descripcion ?? '',
        tipoColectivo: datosIniciales?.tipoColectivo ?? '',
        ubicacionId: datosIniciales?.ubicacion?.id == null ? '' : String(datosIniciales.ubicacion.id)
    });

    const [ubicaciones, setUbicaciones] = useState([]);
    const [cargandoUbicaciones, setCargandoUbicaciones] = useState(true);
    const [errorUbicaciones, setErrorUbicaciones] = useState('');
    const [intentoCarga, setIntentoCarga] = useState(0);

    const [enviando, setEnviando] = useState(false);
    const [error, setError] = useState('');
    const [registrado, setRegistrado] = useState(false);

    useEffect(() => {
        nombreRef.current?.focus();
    }, []);

    useEffect(() => {
        if (error || registrado) {
            mensajeRef.current?.focus();
        }
    }, [error, registrado]);

    useEffect(() => {
        const controller = new AbortController();

        async function cargarUbicaciones() {
            setCargandoUbicaciones(true);
            setErrorUbicaciones('');

            try {
                const respuesta = await fetch(`${API_URL}/ubicaciones`, {
                    signal: controller.signal
                });

                if (!respuesta.ok) {
                    throw new Error('No se pudieron cargar las ubicaciones.');
                }

                const resultado = await respuesta.json();

                if (
                    !Array.isArray(resultado) ||
                    resultado.some(ubicacion =>
                        !ubicacion ||
                        ubicacion.id == null ||
                        typeof ubicacion.nombre !== 'string'
                    )
                ) {
                    throw new Error('El catálogo recibido no es válido.');
                }

                if (!controller.signal.aborted) {
                    setUbicaciones(resultado);
                }
            } catch {
                if (!controller.signal.aborted) {
                    setErrorUbicaciones(
                        esEdicion
                            ? 'No pudimos cargar las ubicaciones. Podés reintentar; conservaremos la ubicación actual.'
                            : 'No pudimos cargar las ubicaciones. Podés reintentar o registrarte sin indicar una.'
                    );
                }
            } finally {
                if (!controller.signal.aborted) {
                    setCargandoUbicaciones(false);
                }
            }
        }

        cargarUbicaciones();

        return () => controller.abort();
    }, [intentoCarga, esEdicion]);

    function actualizarCampo(event) {
        const { name, value } = event.target;

        setDatos(actuales => ({
            ...actuales,
            [name]: value
        }));

        setError('');
    }

    async function guardarColectivo(event) {
        event.preventDefault();

        if (enviandoRef.current || registrado) return;

        if (!datos.nombre.trim() || !datos.descripcion.trim()) {
            setError('Completá el nombre y la descripción del colectivo.');
            return;
        }

        if (!datos.tipoColectivo) {
            setError('Seleccioná el tipo de colectivo.');
            return;
        }

        const ubicacion = ubicaciones.find(
            opcion => String(opcion.id) === datos.ubicacionId
        ) ?? (String(datosIniciales?.ubicacion?.id) === datos.ubicacionId
            ? datosIniciales.ubicacion : undefined);

        if (datos.ubicacionId && !ubicacion) {
            setError('Seleccioná una ubicación válida o dejala sin indicar.');
            return;
        }

        const nuevoColectivo = {
            nombre: datos.nombre.trim(),
            descripcion: datos.descripcion.trim(),
            tipoColectivo: datos.tipoColectivo,
            ...(ubicacion && {
                ubicacion: {
                    id: String(ubicacion.id),
                    nombre: ubicacion.nombre
                }
            })
        };

        enviandoRef.current = true;
        setEnviando(true);
        setError('');

        try {
            if (onGuardar) {
                await onGuardar(nuevoColectivo);
            } else {
                const respuesta = await fetch(`${API_URL}/colectivos`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(nuevoColectivo)
                });

                if (!respuesta.ok) {
                    throw new Error('No se pudo registrar el colectivo.');
                }
            }

            setRegistrado(true);
        } catch {
            setError(
                esEdicion
                    ? 'No pudimos guardar los cambios. Los datos siguen en el formulario para que puedas reintentar.'
                    : 'No pudimos confirmar el registro. Los datos siguen en el formulario. Revisá la conexión antes de reintentar.'
            );
        } finally {
            enviandoRef.current = false;
            setEnviando(false);
        }
    }

    return (
        <main className="registro-colectivo">
            <div className="registro-colectivo__contenido">
                <h1>{esEdicion ? 'Editá el perfil de tu colectivo' : 'Registrá tu colectivo'}</h1>

                <p className="registro-colectivo__introduccion">
                    {esEdicion
                        ? 'Actualizá los datos de tu organización y la causa que impulsa.'
                        : 'Contanos sobre tu organización y la causa que impulsa.'}
                </p>

                {registrado ? (
                    <div className="registro-colectivo__formulario">
                        <h2 ref={mensajeRef} tabIndex={-1}>
                            {esEdicion ? 'Cambios guardados' : 'Colectivo registrado'}
                        </h2>

                        <p>
                            Los datos de tu organización se guardaron
                            correctamente.
                        </p>

                        <button
                            type="button"
                            hidden={!esEdicion}
                            onClick={() => {
                                setRegistrado(false);
                                requestAnimationFrame(() => nombreRef.current?.focus());
                            }}
                        >
                            Seguir editando
                        </button>

                        <button
                            type="button"
                            onClick={() => navigate('/')}
                        >
                            Volver al inicio
                        </button>
                    </div>
                ) : (
                    <form
                        className="registro-colectivo__formulario"
                        onSubmit={guardarColectivo}
                        aria-busy={enviando}
                    >
                        <p className="registro-colectivo__aviso">
                            Los campos con * son obligatorios.
                            La ubicación es opcional.
                        </p>

                        <fieldset
                            className="registro-colectivo__campos"
                            disabled={enviando}
                        >
                            <legend>Datos de la organización</legend>

                            <div className="registro-colectivo__campo">
                                <label htmlFor="nombre-colectivo">
                                    Nombre del colectivo *
                                </label>

                                <input
                                    ref={nombreRef}
                                    id="nombre-colectivo"
                                    name="nombre"
                                    type="text"
                                    autoComplete="organization"
                                    value={datos.nombre}
                                    onChange={actualizarCampo}
                                    required
                                />
                            </div>

                            <div className="registro-colectivo__campo">
                                <label htmlFor="tipo-colectivo">
                                    Tipo de colectivo *
                                </label>

                                <select
                                    id="tipo-colectivo"
                                    name="tipoColectivo"
                                    value={datos.tipoColectivo}
                                    onChange={actualizarCampo}
                                    required
                                >
                                    <option value="">
                                        Seleccioná una opción
                                    </option>

                                    {TIPOS_COLECTIVO.map(tipo => (
                                        <option
                                            key={tipo.value}
                                            value={tipo.value}
                                        >
                                            {tipo.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="registro-colectivo__campo registro-colectivo__campo--completo">
                                <label htmlFor="descripcion-colectivo">
                                    Descripción *
                                </label>

                                <textarea
                                    id="descripcion-colectivo"
                                    name="descripcion"
                                    rows={5}
                                    value={datos.descripcion}
                                    onChange={actualizarCampo}
                                    aria-describedby="descripcion-ayuda"
                                    required
                                />

                                <p id="descripcion-ayuda">
                                    Contanos qué hace tu organización y
                                    qué causa representa.
                                </p>
                            </div>

                            <div className="registro-colectivo__campo registro-colectivo__campo--completo">
                                <label htmlFor="ubicacion-colectivo">
                                    Ubicación (opcional)
                                </label>

                                <select
                                    id="ubicacion-colectivo"
                                    name="ubicacionId"
                                    aria-describedby={esEdicion && datosIniciales?.ubicacion?.id ? 'ubicacion-edicion-ayuda' : undefined}
                                    value={datos.ubicacionId}
                                    onChange={actualizarCampo}
                                    disabled={
                                        cargandoUbicaciones ||
                                        Boolean(errorUbicaciones)
                                    }
                                >
                                    <option value="" disabled={esEdicion && Boolean(datosIniciales?.ubicacion?.id)}>
                                        {cargandoUbicaciones
                                            ? 'Cargando ubicaciones…'
                                            : 'Prefiero no indicar'}
                                    </option>

                                    {datosIniciales?.ubicacion?.id != null && !ubicaciones.some(
                                        ubicacion => String(ubicacion.id) === String(datosIniciales.ubicacion.id)
                                    ) && (
                                        <option value={String(datosIniciales.ubicacion.id)}>
                                            {datosIniciales.ubicacion.nombre || `Ubicación actual (${datosIniciales.ubicacion.id})`}
                                        </option>
                                    )}

                                    {ubicaciones.map(ubicacion => (
                                        <option
                                            key={ubicacion.id}
                                            value={String(ubicacion.id)}
                                        >
                                            {ubicacion.nombre}
                                        </option>
                                    ))}
                                </select>

                                {esEdicion && datosIniciales?.ubicacion?.id && (
                                    <p id="ubicacion-edicion-ayuda">
                                        Podés cambiar la ubicación actual. Por el momento no es posible quitarla.
                                    </p>
                                )}

                                {errorUbicaciones && (
                                    <>
                                        <p role="status">
                                            {errorUbicaciones}
                                        </p>

                                        <button
                                            type="button"
                                            className="registro-colectivo__secundario"
                                            onClick={() =>
                                                setIntentoCarga(
                                                    actual => actual + 1
                                                )
                                            }
                                        >
                                            Reintentar ubicaciones
                                        </button>
                                    </>
                                )}
                            </div>
                        </fieldset>

                        {error && (
                            <p
                                ref={mensajeRef}
                                className="registro-colectivo__error"
                                role="alert"
                                tabIndex={-1}
                            >
                                {error}
                            </p>
                        )}

                        {enviando && (
                            <p role="status">{esEdicion ? 'Guardando cambios…' : 'Registrando colectivo…'}</p>
                        )}

                        <div className="registro-colectivo__acciones">
                            <button
                                type="button"
                                className="registro-colectivo__secundario"
                                onClick={() => navigate(esEdicion ? '/' : '/elegir-rol')}
                                disabled={enviando}
                            >
                                {esEdicion ? 'Volver al inicio' : 'Atrás'}
                            </button>

                            <button type="submit" disabled={enviando}>
                                {enviando
                                    ? esEdicion ? 'Guardando…' : 'Registrando…'
                                    : esEdicion ? 'Guardar cambios' : 'Registrar colectivo'}
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </main>
    );
}
