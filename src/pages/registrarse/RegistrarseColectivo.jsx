import AppSnackbar from '../../components/ui/AppSnackbar';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Textarea from '../../components/ui/Textarea';
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { ubicacionService } from '../../services/ubicacionService';
import { getHomePath, getSessionRole, useSession } from '../../context/SessionContext';
import FormRegistro from '../../components/auth/FormRegistro';
import InputEditarCredenciales  from '../../components/auth/InputEditarCredenciales';
import { validarCredencialesRegistro } from '../../utils/validarRegistro.js';

const TIPOS_COLECTIVO = [
    { value: 'Fundacion', label: 'Fundación' },
    { value: 'Asociacion barrial', label: 'Asociación barrial' },
    { value: 'ONG', label: 'ONG' },
    { value: 'Asamblea', label: 'Asamblea' }
];

export default function RegistrarseColectivo({ modo = 'registro', datosIniciales = null, onGuardar }) {
    const esEdicion = modo === 'edicion';
    const { registrar, role } = useSession();
    const [credenciales, setCredenciales] = useState({ usuario: '', password: '', confirmacionPassword: '' });
    const navigate = useNavigate();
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

    useEffect(() => {
        if (error) {
            mensajeRef.current?.focus();
        }
    }, [error]);

    useEffect(() => {
        const controller = new AbortController();

        async function cargarUbicaciones() {
            setCargandoUbicaciones(true);
            setErrorUbicaciones('');

            try {
                const resultado = await ubicacionService.obtenerTodas({
                    signal: controller.signal
                });

                if (!controller.signal.aborted) {
                    setUbicaciones(resultado);
                }
            } catch (error) {
                if (!controller.signal.aborted) {
                    setErrorUbicaciones(error.message);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setCargandoUbicaciones(false);
                }
            }
        }

        cargarUbicaciones();

        return () => controller.abort();
    }, [intentoCarga]);

    function actualizarCampo(event) {
        const { name, value } = event.target;

        setDatos(actuales => ({
            ...actuales,
            [name]: value
        }));

        setError('');
    }

    function actualizarCredencial(event) {
        const { name, value } = event.target;
        setCredenciales(actual => ({ ...actual, [name]: value }));
        setError('');
    }

    async function guardarColectivo(event) {
        event.preventDefault();

        if (enviandoRef.current) return;

        if (!esEdicion) {
            const validacion = validarCredencialesRegistro(credenciales);
            if (validacion) {
                setError(validacion.mensaje);
                event.currentTarget.elements.namedItem(validacion.campo)?.focus();
                return;
            }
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
                const nuevaCuenta = await registrar({
                    usuario: credenciales.usuario.trim().toLowerCase(),
                    password: credenciales.password,
                    tipoCuenta: 'colectivo',
                    perfil: nuevoColectivo
                });
                navigate(getHomePath(getSessionRole(nuevaCuenta)), { replace: true, flushSync: true, state: { feedback: { severity: 'success', message: 'Tu cuenta se registró correctamente. ¡Bienvenido/a!' } } });
            }

        } catch (error) {
            setError(error.message);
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

                        {esEdicion ? <InputEditarCredenciales /> : <FormRegistro
                            usuario={credenciales.usuario}
                            password={credenciales.password}
                            confirmacionPassword={credenciales.confirmacionPassword}
                            onChange={actualizarCredencial}
                            autoFocus
                        />}

                        <div className="form-field">
                            <label htmlFor="nombre-colectivo">
                                Nombre del colectivo *
                            </label>

                            <Input
                                autoFocus={esEdicion}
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
                                    <AppSnackbar severity="error">{errorUbicaciones}</AppSnackbar>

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
                        <AppSnackbar ref={mensajeRef} tabIndex={-1} severity="error" onClose={() => setError('')}>{error}</AppSnackbar>
                    )}

                    {enviando && (
                        <p role="status">{esEdicion ? 'Guardando cambios…' : 'Registrando colectivo…'}</p>
                    )}

                    <div className="form-actions form-actions--main">
                        <Button
                            variant="secondary"
                            type="button"
                            onClick={() => navigate(esEdicion ? getHomePath(role) : '/elegir-rol')}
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
            </div>
        </main>
    );
}
