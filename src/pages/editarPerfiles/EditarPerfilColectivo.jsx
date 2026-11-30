import AppSnackbar from '../../components/ui/AppSnackbar';
import Button from '../../components/ui/Button';
import { useEffect, useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router';
import RegistrarseColectivo from '../registrarse/RegistrarseColectivo';
import { colectivoService } from '../../services/colectivoService';
import { getHomePath, getProfileEditPath, useSession } from '../../context/SessionContext';

export default function EditarPerfilColectivo() {
    const { id } = useParams();
    const { user, role, manejarErrorSesion } = useSession();
    const navigate = useNavigate();
    const profileId = user.profileId;
    const [perfil, setPerfil] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');
    const [intento, setIntento] = useState(0);

    useEffect(() => {
        if (id !== profileId) return;
        const controller = new AbortController();

        async function cargarPerfil() {
            setCargando(true);
            setError('');
            setPerfil(null);
            try {
                const datos = await colectivoService.obtenerPorId(profileId, {
                    signal: controller.signal
                });
                if (!controller.signal.aborted) setPerfil(datos);
            } catch (error) {
                if (!controller.signal.aborted) {
                    manejarErrorSesion(error);
                    setError(error.message);
                }
            } finally {
                if (!controller.signal.aborted) setCargando(false);
            }
        }

        cargarPerfil();
        return () => controller.abort();
    }, [id, profileId, intento, manejarErrorSesion]);

    async function guardarPerfil(datos) {
        try {
            await colectivoService.actualizar(profileId, datos);
            navigate(getHomePath(role), { replace: true, state: { feedback: { severity: 'success', message: 'Perfil actualizado correctamente.' } } });
        } catch (error) {
            manejarErrorSesion(error);
            throw error;
        }
    }

    if (id !== profileId) return <Navigate to={getProfileEditPath(user)} replace />;

    if (cargando || error) {
        return (
            <main className="form-page registro-colectivo" aria-busy={cargando}>
                <div className="form-page__content">
                    <h1>Editá el perfil de tu colectivo</h1>
                    <div className="panel editar-colectivo__estado">
                        {cargando ? <p role="status">Cargando el perfil del colectivo…</p> : (
                            <>
                                <AppSnackbar severity="error">{error}</AppSnackbar>
                                <Button type="button" onClick={() => setIntento(actual => actual + 1)}>
                                    Reintentar
                                </Button>
                            </>
                        )}
                    </div>
                </div>
            </main>
        );
    }

    return <RegistrarseColectivo key={profileId} modo="edicion" datosIniciales={perfil} onGuardar={guardarPerfil} />;
}
