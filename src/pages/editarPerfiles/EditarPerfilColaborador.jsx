import AppSnackbar from '../../components/ui/AppSnackbar';
import Button from '../../components/ui/Button';
import { useEffect, useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router';
import RegistrarseColaborador from '../registrarse/RegistrarseColaborador';
import { colaboradorService } from '../../services/colaboradorService';
import { getHomePath, getProfileEditPath, useSession } from '../../context/SessionContext';

export default function EditarPerfilColaborador() {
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
                const datos = await colaboradorService.obtenerPorId(profileId, {
                    signal: controller.signal
                });

                if (!controller.signal.aborted) {
                    setPerfil(datos);
                }
            } catch (error) {
                if (!controller.signal.aborted) {
                    manejarErrorSesion(error);
                    setError(error.message);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setCargando(false);
                }
            }
        }

        cargarPerfil();

        return () => controller.abort();
    }, [id, profileId, intento, manejarErrorSesion]);

    async function guardarPerfil(datos) {
        try {
            await colaboradorService.actualizar(profileId, datos);
            navigate(getHomePath(role), { replace: true, state: { feedback: { severity: 'success', message: 'Perfil actualizado correctamente.' } } });
        } catch (error) {
            manejarErrorSesion(error);
            throw error;
        }
    }

    if (id !== profileId) return <Navigate to={getProfileEditPath(user)} replace />;

    if (cargando) {
        return (
            <main className="form-page registro-colaborador" aria-busy="true">
                <div className="form-page__content">
                    <h1>Editá tu perfil de colaborador</h1>
                    <p role="status">Cargando tu perfil…</p>
                </div>
            </main>
        );
    }

    if (error) {
        return (
            <main className="form-page registro-colaborador">
                <div className="form-page__content editar-colaborador__estado">
                <h1>No pudimos abrir el perfil</h1>

                <AppSnackbar severity="error">{error}</AppSnackbar>

                <Button
                    type="button"
                    onClick={() => setIntento(actual => actual + 1)}
                >
                    Reintentar
                </Button>
                </div>
            </main>
        );
    }

    return (
        <RegistrarseColaborador
            key={profileId}
            modo="edicion"
            datosIniciales={perfil}
            onGuardar={guardarPerfil}
        />
    );
}
