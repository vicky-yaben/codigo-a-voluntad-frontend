import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Textarea from '../../components/ui/Textarea';
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { useSession } from '../../context/SessionContext';
import { API_URL, validarCredenciales } from '../../api/auth';


const TIPOS_COLECTIVO = [
    { value: 'Fundacion', label: 'Fundación' },
    { value: 'Asociacion barrial', label: 'Asociación barrial' },
    { value: 'ONG', label: 'ONG' },
    { value: 'Asamblea', label: 'Asamblea' }
];

export default function RegistrarseColectivo({ modo = 'registro', datosIniciales = null, onGuardar }) {
    const esEdicion = modo === 'edicion';
    const navigate = useNavigate();
    const { register } = useSession();
    const [usuario, setUsuario] = useState('');
    const [password, setPassword] = useState('');
    const nombreRef = useRef(null);
    const mensajeRef = useRef(null);
    const enviandoRef = useRef(false);

    const [datos, setDatos] = useState({
        nombre: datosIniciales?.nombre ?? '',
        descripcion: datosIniciales?.descripcion ?? '',
        tipoColectivo: datosIniciales?.tipoColectivo ?? '',
        ubicacionId: String(datosIniciales?.ubicacion?.id ?? '')
    });

    const [ubicaciones, setUbicaciones] = useState([]);
    const [cargandoUbicaciones, setCargandoUbicaciones] = useState(true);
    const [errorUbicaciones, setErrorUbicaciones] = useState('');
    const [intentoCarga, setIntentoCarga] = useState(0);

    const [enviando, setEnviando] = useState(false);
    const [error, setError] = useState('');
    const [registrado, setRegistrado] = useState(false);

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

        if (!esEdicion) {
            const errorCredenciales = validarCredenciales(usuario, password);
            if (errorCredenciales) { setError(errorCredenciales); return; }
        }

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
                await register({ usuario, password, tipoCuenta: 'colectivo', perfil: nuevoColectivo });
                setPassword('');
                navigate('/inicio-colectivo', { replace: true });
            }

            setRegistrado(true);
        } catch (error) {
            setError(
                error.message || (esEdicion
                    ? 'No pudimos guardar los cambios. Los datos siguen en el formulario para que puedas reintentar.'
                    : 'No pudimos confirmar el registro. Los datos siguen en el formulario. Revisá la conexión antes de reintentar.')
            );
        } finally {
            enviandoRef.current = false;
            setEnviando(false);
        }
    }

    return (
        <main className="form-page registro-colectivo">
            <div className="form-page__content">
                <h1>{esEdicion ? 'Editá el perfil de tu colectivo' : 'Registrá tu colectivo'}</h1>

                <p className="form-intro">
                    {esEdicion
                        ? 'Actualizá los datos de tu organización y la causa que impulsa.'
                        : 'Contanos sobre tu organización y la causa que impulsa.'}
                </p>

                {registrado ? (
                    <div className="panel">
                        <h2 ref={mensajeRef} tabIndex={-1}>
                            {esEdicion ? 'Cambios guardados' : 'Colectivo registrado'}
                        </h2>

                        <p>
                            Los datos de tu organización se guardaron
                            correctamente.
                        </p>

                        <Button
                            type="button"
                            hidden={!esEdicion}
                            onClick={() => {
                                setRegistrado(false);
                                requestAnimationFrame(() => nombreRef.current?.focus());
                            }}
                        >
                            Seguir editando
                        </Button>

                        <Button
                            type="button"
                            onClick={() => navigate('/')}
                        >
                            Volver al inicio
                        </Button>
                    </div>
                ) : (
                    <form
                        className="panel"
                        onSubmit={guardarColectivo}
                        aria-busy={enviando}
                    >
                        <p className="form-note">
                            Los campos con * son obligatorios.
                            La ubicación es opcional.
                        </p>

                        <fieldset
                            className="form-columns"
                            disabled={enviando}
                        >
                            <legend>Datos de la organización</legend>

                            {!esEdicion && <>
                                <div className="form-field">
                                    <label htmlFor="usuario-colectivo">Usuario *</label>
                                    <Input id="usuario-colectivo" name="usuario" autoComplete="username"
                                        required minLength={3} maxLength={50} value={usuario}
                                        onChange={event => { setUsuario(event.target.value); setError(''); }} />
                                </div>
                                <div className="form-field">
                                    <label htmlFor="password-colectivo">Contraseña *</label>
                                    <Input id="password-colectivo" name="password" type="password"
                                        autoComplete="new-password" required minLength={8}
                                        aria-describedby="password-colectivo-ayuda" value={password}
                                        onChange={event => { setPassword(event.target.value); setError(''); }} />
                                    <p id="password-colectivo-ayuda">Al menos 8 caracteres.</p>
                                </div>
                            </>}

                            <div className="form-field">
                                <label htmlFor="nombre-colectivo">
                                    Nombre del colectivo *
                                </label>

                                <Input
                                    autoFocus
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

                            <div className="form-field">
                                <label htmlFor="tipo-colectivo">
                                    Tipo de colectivo *
                                </label>

                                <Select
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
                                </Select>
                            </div>

                            <div className="form-field form-field--full">
                                <label htmlFor="descripcion-colectivo">
                                    Descripción *
                                </label>

                                <Textarea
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

                            <div className="form-field form-field--full">
                                <label htmlFor="ubicacion-colectivo">
                                    Ubicación (opcional)
                                </label>

                                <Select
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
                                </Select>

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

                                        <Button
                                          variant="secondary"
                                            type="button"
                                                                                        onClick={() =>
                                                setIntentoCarga(
                                                    actual => actual + 1
                                                )
                                            }
                                        >
                                            Reintentar ubicaciones
                                        </Button>
                                    </>
                                )}
                            </div>
                        </fieldset>

                        {error && (
                            <p
                                ref={mensajeRef}
                                className="form-error"
                                role="alert"
                                tabIndex={-1}
                            >
                                {error}
                            </p>
                        )}

                        {enviando && (
                            <p role="status">{esEdicion ? 'Guardando cambios…' : 'Registrando colectivo…'}</p>
                        )}

                        <div className="form-actions">
                            <Button
                              variant="secondary"
                                type="button"
                                                                onClick={() => navigate(esEdicion ? '/' : '/elegir-rol')}
                                disabled={enviando}
                            >
                                {esEdicion ? 'Volver al inicio' : 'Atrás'}
                            </Button>

                            <Button type="submit" disabled={enviando}>
                                {enviando
                                    ? esEdicion ? 'Guardando…' : 'Registrando…'
                                    : esEdicion ? 'Guardar cambios' : 'Registrar colectivo'}
                            </Button>
                        </div>
                    </form>
                )}
            </div>
        </main>
    );
}
